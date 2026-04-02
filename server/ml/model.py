import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error

# ======================
# CREATE FAKE DATA
# ======================
data = pd.DataFrame({
    "quantity": np.random.randint(1, 50, 100),
    "location": np.random.randint(1, 5, 100),  # encoded locations
    "hour": np.random.randint(0, 24, 100),
    "demand": np.random.randint(5, 60, 100)
})

# ======================
# FEATURES / TARGET
# ======================
X = data[["quantity", "location", "hour"]]
y = data["demand"]

# ======================
# SPLIT
# ======================
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# ======================
# TRAIN MODEL
# ======================
model = LinearRegression()
model.fit(X_train, y_train)

# ======================
# EVALUATE
# ======================
predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
mse = mean_squared_error(y_test, predictions)

print("MAE:", mae)
print("MSE:", mse)

# ======================
# PREDICT FUNCTION
# ======================
def predict_demand(quantity, location, hour):
    return model.predict([[quantity, location, hour]])[0]