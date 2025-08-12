# SizePredict AI - T-Shirt Size Prediction Application

## Overview

SizePredict AI is a full-stack web application that uses machine learning to predict T-shirt sizes based on user physical measurements and lifestyle data. The application combines a React-based frontend with an Express.js backend and integrates Python machine learning models to provide accurate size predictions with confidence scores.

The system accepts user inputs like height, weight, age, daily calorie intake, and steps per day to generate personalized T-shirt size recommendations (Small, Medium, Large) along with confidence percentages. All predictions are stored for historical tracking and analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite for build tooling
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints for prediction and data retrieval
- **Machine Learning Integration**: Python subprocess execution for ML model predictions
- **Error Handling**: Centralized error middleware with structured error responses
- **Development Tools**: Vite development server with HMR and custom middleware

### Data Storage Solutions
- **Development Storage**: In-memory storage using Map data structures
- **Database Configuration**: Drizzle ORM configured for PostgreSQL with Neon Database
- **Schema Management**: Shared schema definitions using Drizzle and Zod validation
- **Data Models**: Users and predictions with UUID primary keys and timestamp tracking

### Machine Learning Architecture
- **ML Framework**: Python with scikit-learn for neural network classification
- **Model Type**: Multi-Layer Perceptron (MLPClassifier) for size prediction
- **Data Processing**: StandardScaler for feature normalization and missing value handling
- **Model Persistence**: Pickle serialization for trained model and preprocessing parameters
- **Training Pipeline**: Automated model training with outlier detection and data validation

### Authentication and Authorization
- **Current State**: Basic user schema defined but not fully implemented
- **Planned Implementation**: User authentication system with session management
- **Data Privacy**: Individual prediction tracking per user account

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Connection**: @neondatabase/serverless driver for database connectivity

### UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for interactive UI elements

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

### Machine Learning Dependencies
- **Python Libraries**: NumPy, scikit-learn, pandas for data processing and ML
- **Model Training**: Automated training pipeline with cross-validation
- **Prediction API**: RESTful interface between Node.js backend and Python ML models

### Validation and Type Safety
- **Zod**: Runtime type validation for API requests and responses
- **TypeScript**: Compile-time type checking across the entire stack
- **Drizzle-Zod**: Integration between database schema and validation

### Styling and Design System
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Type-safe variant management for components
- **Custom Design Tokens**: Brand colors and spacing variables for consistent theming