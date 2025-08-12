import numpy as np
import pandas as pd
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
import pickle
import os

def load_and_preprocess_data():
    """Load and preprocess the dataset with missing value handling"""
    # Load the dataset
    df = pd.read_csv(os.path.join(os.path.dirname(__file__), 'dataset.csv'))
    
    # Calculate averages for missing value replacement
    height_avg = df['Height_cm'].mean()
    weight_avg = df['Weight_kg'].mean()
    age_avg = df['Age'].mean()
    calories_avg = df['Daily_Calorie_Intake'].mean()
    steps_avg = df['Steps_per_Day'].mean()
    
    # Replace missing/zero values with averages
    df['Height_cm'] = df['Height_cm'].fillna(height_avg).replace(0, height_avg)
    df['Weight_kg'] = df['Weight_kg'].fillna(weight_avg).replace(0, weight_avg)
    df['Age'] = df['Age'].fillna(age_avg).replace(0, age_avg)
    df['Daily_Calorie_Intake'] = df['Daily_Calorie_Intake'].fillna(calories_avg).replace(0, calories_avg)
    df['Steps_per_Day'] = df['Steps_per_Day'].fillna(steps_avg).replace(0, steps_avg)
    
    # Outlier detection and correction using IQR method
    def remove_outliers(column):
        Q1 = column.quantile(0.25)
        Q3 = column.quantile(0.75)
        IQR = Q3 - Q1
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        return column.clip(lower_bound, upper_bound)
    
    df['Height_cm'] = remove_outliers(df['Height_cm'])
    df['Weight_kg'] = remove_outliers(df['Weight_kg'])
    df['Age'] = remove_outliers(df['Age'])
    df['Daily_Calorie_Intake'] = remove_outliers(df['Daily_Calorie_Intake'])
    df['Steps_per_Day'] = remove_outliers(df['Steps_per_Day'])
    
    # Prepare features and labels
    X = df[['Height_cm', 'Weight_kg', 'Age', 'Daily_Calorie_Intake', 'Steps_per_Day']].values
    
    # Map size labels to numbers
    size_mapping = {'Small': 0, 'Medium': 1, 'Large': 2}
    y = df['Size'].map(size_mapping).values
    
    # Save preprocessing parameters
    preprocessing_params = {
        'height_avg': height_avg,
        'weight_avg': weight_avg,
        'age_avg': age_avg,
        'calories_avg': calories_avg,
        'steps_avg': steps_avg,
        'size_mapping': size_mapping,
        'reverse_mapping': {v: k for k, v in size_mapping.items()}
    }
    
    return X, y, preprocessing_params

def train_model():
    """Train the enhanced ML model"""
    print("Loading and preprocessing data...")
    X, y, preprocessing_params = load_and_preprocess_data()
    
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"Training set size: {X_train.shape[0]}")
    print(f"Test set size: {X_test.shape[0]}")
    
    # Create and train the model
    model = make_pipeline(
        StandardScaler(),
        MLPClassifier(
            hidden_layer_sizes=(20, 10),
            max_iter=2000,
            random_state=42,
            early_stopping=True,
            validation_fraction=0.1,
            n_iter_no_change=10
        )
    )
    
    print("Training model...")
    model.fit(X_train, y_train)
    
    # Evaluate the model
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"Model accuracy: {accuracy:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, 
                               target_names=['Small', 'Medium', 'Large']))
    
    # Save the model and preprocessing parameters
    model_dir = os.path.dirname(__file__)
    
    with open(os.path.join(model_dir, 'size_prediction_model.pkl'), 'wb') as f:
        pickle.dump(model, f)
    
    with open(os.path.join(model_dir, 'preprocessing_params.pkl'), 'wb') as f:
        pickle.dump(preprocessing_params, f)
    
    print("Model and preprocessing parameters saved successfully!")
    
    return model, preprocessing_params

if __name__ == "__main__":
    train_model()
