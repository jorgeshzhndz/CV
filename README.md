# **Jorge Sánchez Hernández**
### Biotechnology Graduate | Data Scientist | Healthcare & Real-World Evidence Researcher

📍 Valencia, Spain  
📧 [jorge7sh@gmail.com](mailto:jorge7sh@gmail.com)  
💼 [LinkedIn: jsanchezhernandezz](https://linkedin.com)  
📞 (+34) 678263313

---

## Summary
Biotechnologist with a master’s degree in Research and Rational Use of Medicines and experience in healthcare databases, pharmacoepidemiology, and real-world evidence generation. Currently completing an intensive Data Science course. I collaborate with public health research projects using regional healthcare information systems to evaluate medication use and healthcare outcomes. International academic experience and strong interest in healthcare innovation, patient-centered solutions, and cross-functional collaboration within the pharmaceutical industry. Proactive, analytical, and adaptable professional.

---

## 📊 Data Science Projects

### 🫀 Cardiovascular Risk Prediction: ML model + live web app
[![Try the live app](https://static.streamlit.io/badges/streamlit_badge_black_white.svg)](https://riesgocardiovascular.streamlit.app/)
&nbsp;[**Repository**](https://github.com/jorgeshzhndz/Riesgo_Cardiovascular_ML) · *Python · scikit-learn · XGBoost · Streamlit*

Supervised ML model that estimates a Spanish adult's probability of cardiovascular disease (heart attack, angina, coronary disease or stroke) from lifestyle, medical history and demographics, and classifies it as **low, moderate or high risk**.
* **Data:** Spanish Health Survey 2025 (Ministry of Health & INE): 20,016 adults, 40 predictors. Variables that leak the outcome (medication, hospital visits, lab measurements) were deliberately excluded.
* **Modelling:** 5 models (Logistic Regression, Decision Tree, Random Forest, XGBoost, KNN) in a single scikit-learn `Pipeline`, tuned with 5-fold CV on F1 and class weights for the 10% positive rate.
* **Result:** Logistic Regression chosen as final model: **ROC AUC 0.78** and **recall 0.70** (detects 7 in 10 cases). The high-risk group concentrates ~71% of cases.
* **Interactive app:** fill in a health profile and get a risk score and level instantly at **[riesgocardiovascular.streamlit.app](https://riesgocardiovascular.streamlit.app/)**.

```mermaid
---
config:
  xyChart:
    height: 300
---
xychart-beta
    title "Test-set performance by model (bars: ROC AUC, line: recall)"
    x-axis ["Logistic Reg.", "Decision Tree", "Random Forest", "XGBoost", "KNN"]
    y-axis "Score" 0 --> 1
    bar [0.783, 0.749, 0.781, 0.777, 0.624]
    line [0.704, 0.689, 0.551, 0.657, 0.040]
```

<details>
<summary><b>Why not accuracy?</b> (click to expand)</summary>

With only 10% of cases, a model that predicts "nobody is sick" is 90% accurate. KNN reaches 0.89 accuracy but detects only 4% of cases, so the model was chosen on ROC AUC and recall, which matter most for screening.

| Model | Accuracy | Precision | Recall | F1 | ROC AUC |
|---|:---:|:---:|:---:|:---:|:---:|
| **Logistic Regression** | 0.738 | 0.232 | **0.704** | 0.349 | **0.783** |
| Decision Tree | 0.722 | 0.218 | 0.689 | 0.331 | 0.749 |
| Random Forest | 0.807 | 0.270 | 0.551 | **0.363** | 0.781 |
| XGBoost | 0.767 | 0.248 | 0.657 | 0.360 | 0.777 |
| KNN | 0.891 | 0.235 | 0.040 | 0.069 | 0.624 |

</details>

### 🦠 Antimicrobial Resistance in Electronic Health Records (EDA)
[**Repository**](https://github.com/jorgeshzhndz/Resistencia_Antibioticos) · [**Presentation (PDF)**](https://github.com/jorgeshzhndz/Resistencia_Antibioticos/blob/main/pptx/EDA_Bootcamp_The_Bridge.pdf) · *Python · pandas · SciPy · statsmodels*

Exploratory and statistical analysis of which demographic, clinical, hospital and socioeconomic factors are linked to antimicrobial resistance (AMR), and which bacteria and antibiotics concentrate the most resistance.
* **Data:** Stanford Health Care ARMD dataset (1999–2024). Final cohort: **113,991 positive cultures from 64,648 patients**.
* **Methods:** data-quality audit, cohort flow, Wilson 95% CIs, Cramér's V, non-parametric tests, and multivariable logistic regression with patient-clustered standard errors.
* **Findings:** 67.6% of cultures show at least one resistance. Differences between groups are real but small (6–9 points): respiratory cultures, the most deprived areas (ADI) and patients over 55 show more AMR. Key pathogens: vancomycin-resistant *E. faecium*, multidrug-resistant *P. aeruginosa*, and MRSA.

<p align="center">
  <img src="https://raw.githubusercontent.com/jorgeshzhndz/Resistencia_Antibioticos/main/graphs/graph_2_amr_factor.png" alt="Percentage of cultures with resistant bacteria by gender, culture type, deprivation and age" width="85%">
</p>

<details>
<summary><b>Organism × antibiotic resistance heatmap</b> (click to expand)</summary>
<p align="center">
  <img src="https://raw.githubusercontent.com/jorgeshzhndz/Resistencia_Antibioticos/main/img/heatmap_completo.svg" alt="Heatmap of resistance by organism and antibiotic" width="100%">
</p>
</details>

### 🔌 ML Model REST API with a cloud database
[**Repository**](https://github.com/jorgeshzhndz/Taller_Despliegue_Con_DB) · *Python · FastAPI · PostgreSQL (Supabase) · Render*

REST API that serves a trained regression model: `/api/v1/predict` returns a prediction from query parameters and stores each request in a Supabase PostgreSQL database, and `/api/v1/history` returns the stored predictions.

### 💊 Master's Thesis: Opioid Consumption Trends in Navarre
*R · pharmacoepidemiology · real-world data*

Analysis of opioid consumption trends in Navarre using regional healthcare data (see Education).

---

## 🛠️ Technical Skills & Software
* **Programming Languages:** Python, R, SQL
* **Data Engineering & Science:** Pandas, Data Pipelines, Machine Learning, Predictive Modelling
* **Data Visualization & Tools:** PowerBI, ClinPGx, Office365, ClaudeAI
* **Project Management & Collaboration:** GitHub, Scrum, Agile Methodologies

---

## 💼 Work Experience

### Intern Researcher
**Foundation for the Promotion of Health and Biomedical Research of the Valencian Community (Fundació FISABIO)**  
*Jan. 2026 – Jul. 2026 | Valencia, Spain*
* Analysis of databases used in the Health Services Research & Pharmacoepidemiology.
* Pharmacoepidemiology data analysis utilizing R programming.

---

## 🎓 Education

### Bootcamp in Data Science
**The Bridge Digital Talent Accelerator**  
*Sept. 2026 – Present | Valencia, Spain*
* Advanced Python programming and Data engineering (Pandas, SQL, pipelines).
* Machine Learning and Predictive Modelling.
* Cross-functional Project Management with AI and Cybersecurity teams (GitHub, Scrum).

### Master’s Degree in Research and Rational Use of Medicines (GPA: 9.3)
**University of Valencia**  
*Oct. 2025 – Jul. 2026 | Valencia, Spain*
* Evaluation of benefit-risk balance of pharmacological treatments.
* Real World Data management and optimization of SQL databases.
* Fundamentals of pharmacovigilance and drug safety monitoring.
* [**Master’s thesis:** Analysis of opioid consumption trends in Navarre](https://www.linkedin.com/in/jsanchezhernandezz/overlay/Project/619929090/treasury/?profileId=ACoAAE71NUcBciANPPCi26vS8RTZaVVXKptJXZ8)

### Bachelor’s Degree in Biotechnology
**University of Zaragoza**  
*Sept. 2019 – Jun. 2024 | Zaragoza, Spain*
* Molecular Biology techniques: qPCR, PCR, electrophoresis, etc.
* Cell culture, tissue engineering, and clinical biotechnology.
* [**Bachelor’s thesis:** Role of postbiotics in cancer: a review.](https://zaguan.unizar.es/record/152754?ln=es)

### International & Exchange Programmes
* **Erasmus+ Programme:** Università degli Studi di Bari *(Sept. 2022 - Jul. 2023 | Bari, Italy)*
* **SICUE Exchange Programme:** University of Valencia *(Sept. 2021 – Jun. 2022 | Valencia, Spain)*

---

## Certificates
* ICH Good Clinical Practice E6(R3) & Science Communication
* Universitary Microcredential in Pharmacogenetics (University of Valencia)
* Python Programming Basics (Santander Open Academy)

---

## Languages
* **Spanish:** Native
* **English:** Fluent (C1 Advanced Cambridge)
* **Italian:** Elementary

---

## Soft Skills
Problem-solving • Cooperative • Communicative • Organized • Reliable • Adaptable

