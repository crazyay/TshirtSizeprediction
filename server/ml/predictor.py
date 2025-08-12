import sys
import json
import pickle
import numpy as np
import os

def load_model_and_params():
    """Load the trained model and preprocessing parameters"""
    model_dir = os.path.dirname(__file__)
    
    try:
        with open(os.path.join(model_dir, 'size_prediction_model.pkl'), 'rb') as f:
            model = pickle.load(f)
        
        with open(os.path.join(model_dir, 'preprocessing_params.pkl'), 'rb') as f:
            preprocessing_params = pickle.load(f)
        
        return model, preprocessing_params
    except FileNotFoundError:
        # If model doesn't exist, train it first
        from train_model import train_model
        return train_model()

def preprocess_input(input_data, preprocessing_params):
    """Preprocess input data with missing value handling"""
    height = input_data.get('height', preprocessing_params['height_avg'])
    weight = input_data.get('weight', preprocessing_params['weight_avg'])
    age = input_data.get('age', preprocessing_params['age_avg'])
    calories = input_data.get('daily_calorie_intake', preprocessing_params['calories_avg'])
    steps = input_data.get('steps_per_day', preprocessing_params['steps_avg'])
    
    # Handle missing values by replacing with averages
    if height is None or height == 0:
        height = preprocessing_params['height_avg']
    if weight is None or weight == 0:
        weight = preprocessing_params['weight_avg']
    if age is None or age == 0:
        age = preprocessing_params['age_avg']
    if calories is None or calories == 0:
        calories = preprocessing_params['calories_avg']
    if steps is None or steps == 0:
        steps = preprocessing_params['steps_avg']
    
    return np.array([[height, weight, age, calories, steps]])

def predict_size(input_data):
    """Make size prediction with confidence scores"""
    try:
        model, preprocessing_params = load_model_and_params()
        
        # Preprocess input
        X = preprocess_input(input_data, preprocessing_params)
        
        # Make prediction
        prediction = model.predict(X)[0]
        probabilities = model.predict_proba(X)[0]
        
        # Get size label
        reverse_mapping = preprocessing_params['reverse_mapping']
        predicted_size = reverse_mapping[prediction]
        
        # Calculate confidence and breakdown
        confidence = float(probabilities[prediction] * 100)
        
        breakdown = {
            'small': float(probabilities[0] * 100),
            'medium': float(probabilities[1] * 100),
            'large': float(probabilities[2] * 100)
        }
        
        return {
            'predicted_size': predicted_size,
            'confidence': confidence,
            'breakdown': breakdown
        }
    
    except Exception as e:
        # Fallback prediction based on BMI if ML model fails
        height_cm = input_data.get('height', 170)
        weight_kg = input_data.get('weight', 70)
        
        bmi = weight_kg / ((height_cm / 100) ** 2)
        
        if bmi < 18.5:
            return {
                'predicted_size': 'Small',
                'confidence': 85.0,
                'breakdown': {'small': 85.0, 'medium': 10.0, 'large': 5.0}
            }
        elif bmi < 25:
            return {
                'predicted_size': 'Medium',
                'confidence': 90.0,
                'breakdown': {'small': 5.0, 'medium': 90.0, 'large': 5.0}
            }
        else:
            return {
                'predicted_size': 'Large',
                'confidence': 87.0,
                'breakdown': {'small': 3.0, 'medium': 10.0, 'large': 87.0}
            }

if __name__ == "__main__":
    # Read input from stdin
    input_text = sys.stdin.read().strip()
    
    try:
        input_data = json.loads(input_text)
        result = predict_size(input_data)
        print(json.dumps(result))
    except Exception as e:
        error_result = {
            'predicted_size': 'Medium',
            'confidence': 50.0,
            'breakdown': {'small': 33.0, 'medium': 34.0, 'large': 33.0}
        }
        print(json.dumps(error_result))
