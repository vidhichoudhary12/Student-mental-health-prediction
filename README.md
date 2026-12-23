# 🎓 Student Mental Health Prediction System

A Machine Learning-based web application that predicts a student's mental health score based on academic lifestyle, social media usage, sleep patterns, physical activity, and stress levels.

## 📌 Project Overview

Student mental health is an important aspect of academic success and overall well-being. Lifestyle habits, academic pressure, sleep schedules, and social media usage can influence students' well-being.

This project uses Machine Learning to estimate a student's mental health score based on user-provided information.

The system integrates a trained Machine Learning model with a FastAPI backend and a web-based frontend to provide predictions through an interactive interface.

## 🎯 Objectives

- Predict student mental health scores using Machine Learning.
- Understand the relationship between social media usage and student well-being.
- Analyze lifestyle and academic factors.
- Provide an easy-to-use web interface.
- Demonstrate the integration of Machine Learning with a web application.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend development |
| Pandas | Data manipulation |
| NumPy | Numerical operations |
| Scikit-learn | Machine Learning |
| Joblib | Saving and loading the trained model |
| FastAPI | Backend API development |
| HTML | Webpage structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Jupyter Notebook | Data analysis and model development |

## 📂 Project Structure

```text
Student-mental-health-prediction/
│
├── Copy_of_Untitled1.ipynb
├── Mental_Health_Model.pkl
├── Student Social Media And Mental Health Impact.csv
├── main.py
├── index.html2.html
├── style.css
├── script.js
├── requirements.txt
└── .gitignore
```

## 📊 Dataset Description

The project uses the **Student Social Media And Mental Health Impact** dataset.

The dataset includes student-related information such as:

- Age
- Gender
- Country
- Academic Level
- Most Used Social Media Platform
- Purpose of Social Media Usage
- Average Daily Usage Hours
- Daily Unlocks
- Study Hours
- Physical Activity Hours
- Sleep Hours Per Night
- Stress Level

These features are used as inputs for the Machine Learning prediction system.

## ⚙️ Working Process

1. **Data Collection:** Load the student social media and mental health dataset.
2. **Data Preprocessing:** Prepare the dataset for Machine Learning.
3. **Model Training:** Train a Machine Learning model using relevant student-related features.
4. **Model Saving:** Save the trained model as `Mental_Health_Model.pkl`.
5. **Backend Development:** Use FastAPI to load the trained model and handle prediction requests.
6. **Frontend Development:** Build an interactive interface using HTML, CSS, and JavaScript.
7. **Prediction:** Collect student information and return the predicted mental health score.

## 🚀 Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/vidhichoudhary12/Student-mental-health-prediction.git
```

### Step 2: Navigate to the Project Folder

```bash
cd Student-mental-health-prediction
```

### Step 3: Create a Virtual Environment (Optional)

```bash
python -m venv venv
```

Activate the environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Run the FastAPI Backend

```bash
uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:5678`

### Step 6: Access API Documentation

Open the following URL in your browser:

`http://127.0.0.1:5678/docs`

This provides the interactive FastAPI documentation.

## 🔌 API Details

The application provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks whether the API is running |
| POST | `/predict` | Predicts the mental health score |

The prediction endpoint accepts student information, processes the input, and returns the predicted mental health score.

## 📈 Model Input Features

The prediction API accepts the following features:

- Age
- Gender
- Country
- Academic Level
- Most Used Platform
- Purpose of Use
- Average Daily Usage Hours
- Daily Unlocks
- Study Hours
- Physical Activity Hours
- Sleep Hours Per Night
- Stress Level

## 💡 Key Features

- Machine Learning-based prediction.
- FastAPI-powered backend.
- Interactive web interface.
- Student lifestyle and social media-related input features.
- Pre-trained model integration.
- Real-time prediction through an API request.

## 🔮 Future Scope

- Improve prediction accuracy through additional model experimentation.
- Include more diverse student datasets.
- Add visual analytics and dashboards.
- Improve the user interface and user experience.
- Introduce additional features for student well-being analysis.
- Deploy the application on a cloud platform.

## ⚠️ Disclaimer

This project is developed for educational and research purposes only. The predicted score is a model-generated estimate and is not a clinical assessment, mental health diagnosis, or substitute for professional support.

## 👩‍💻 Author

**Vidhi Choudhary**

GitHub: https://github.com/vidhichoudhary12

## ⭐ Support

If you find this project interesting, consider giving the repository a star!

---

**Made with ❤️ using Python, Machine Learning, FastAPI, and Web Technologies.**
