const bcrypt = require('bcrypt');

class AuthEasy {
    //validate user input
    static validateInput({username, email, password}){
        const errors = [];

        if(!username || username.length < 3){
            errors.push("Username Must Be At Least 3 Chatacters Long 😉")
        }

        //email validation
             const emailRegex = /^\S+@\S+\.\S+$/;
             if(!email || emailRegex.test(email)){
                errors.push('Invalid Email Format. ⚡')
             }

             if (!password || password.length < 6){
                errors.push("Password Must Be 6 Character Long.🐱‍🐉")
             }
             return errors;
    }


static sanitizeInput(input){
    if(typeof input !== "string") return input;

    return input 
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "")
            .replace(/'/g, "");
}


//PASSWORD HASH USING BCRYPT.

static async hashPassword(password){
    const saltRounds = 10;
    return await bcrypt.hash(password,saltRounds);
}

//main signup handler

static async processSignup({ username, email, password},
    storageCallback){
        const data  = {
            username: this.sanitizeInput(username).trim(),
            email: this.sanitizeInput(email).toLowerCase().trim(),
            password: this.sanitizeInput(password)
        };


        //validate
        const errors = this.validateInput(data);
        if(errors.length > 0){
            return {success: false, errors}
        }

        try {
            const saved = await storageCallback(user);


            if(saved){
                return {success: true, message: "User Register sucessfully. 🤞"}
            } else {
                return {success: false, errors: ['Failed To Save Users']}
            }

            
        } catch (error) {

            return {success: false, errors: ['Signup Process Failed ☠']}
            
        }
    }


}

module.exports - AuthEasy;