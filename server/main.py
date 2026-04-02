from fastapi import FastAPI, HTTPException
from database import Base, engine, SessionLocal
from schemas.user import UserCreate, UserLogin
from models.user import User
from fastapi.middleware.cors import CORSMiddleware
from schemas.donation import ClaimDonation, DonationCreate
from models.donation import Donation
from ml.model import predict_demand


from jose import JWTError, jwt
from datetime import datetime, timedelta

SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"

Base.metadata.create_all(bind=engine)


app = FastAPI()

@app.get("/predict/")
def predict(quantity: int, location: int, hour: int):
        result = predict_demand(quantity, location, hour)
        return {"predicted_demand": result}

def create_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=24)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

@app.get("/users/")
def read_users():
    db = SessionLocal()
    users = db.query(User).all()
    db.close()
    return {"users": [
            { "id": user.id,"name": user.name, "email": user.email,"phone": user.phone, "address": user.address, "role": user.role } 
             for user in users
                ]
            }
    

@app.get("/users/{user_id}")
def read_user_by_id(user_id: int):
     db = SessionLocal()
     user = db.query(User).filter(User.id == user_id).first()
     db.close()
     if user:
            return {"user": {"name": user.name, "email": user.email, "phone": user.phone, "address": user.address, "id": user.id, "role": user.role}}
     else:
          raise HTTPException(status_code=404, detail="User not found")


    
@app.post("/users/")
def create_user(user:UserCreate):
    db = SessionLocal()

    user.role = user.role.lower()
   
    if user.role not in ["donor", "organization"]:
        db.close()
        raise HTTPException(status_code=400, detail="Role must be either 'donor' or 'organization'")

    new_user = User(name=user.name, email=user.email, phone=user.phone, address=user.address, role=user.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    db.close()
    
    return {
         "id": new_user.id,
        "name": new_user.name,
        "email": new_user.email,
        "phone": new_user.phone,
        "address": new_user.address,
        "role": new_user.role
    }


@app.delete("/users/{user_id}")
def delete_user_by_id(user_id: int):
        db = SessionLocal()
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        db.query(User).filter(User.id == user_id).delete()
        db.commit()
        db.close()
        return {"message": f"User with id {user.id} deleted"}


@app.post("/login/")
def login_user(data: UserLogin):
    db = SessionLocal()
    user = db.query(User).filter(User.email == data.email).first()
    db.close()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    token = create_token({"user_id": user.id})

    return {
        "token": token,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }


@app.post("/donations/")
def create_donation(donation: DonationCreate):
    db = SessionLocal()

    new_donation = Donation(
        title=donation.title,
        quantity=donation.quantity,
        expiration_time=donation.expiration_time,
        location=donation.location,
        donor_id=donation.donor_id
    )

    db.add(new_donation)
    db.commit()
    db.refresh(new_donation)
    db.close()

    return {"message": "Donation created"}



@app.get("/donations/")
def read_donations():
    db = SessionLocal()
    donations = db.query(Donation).all()
    db.close()

    return {
        "donations": [
            {
                "id": d.id,
                "title": d.title,
                "quantity": d.quantity,
                "expiration_time": str(d.expiration_time),
                "location": d.location,
                "donor_id": d.donor_id,

                "claimed": d.claimed,
                "claimed_by": d.claimed_by
            }
            for d in donations
        ]
    }



@app.put("/donations/{donation_id}/claim")
def claim_donation(donation_id: int, data: ClaimDonation):
    db = SessionLocal()

    donation = db.query(Donation).filter(Donation.id == donation_id).first()

    if not donation:
        db.close()
        raise HTTPException(status_code=404, detail="Donation not found")

    if donation.claimed:
        db.close()
        raise HTTPException(status_code=400, detail="Already claimed")

    donation.claimed = True
    donation.claimed_by = data.claimed_by

    db.commit()
    db.refresh(donation)
    db.close()

    return {"message": "Donation claimed successfully"}

        
    
             





       


            
        

        
    
    
   





