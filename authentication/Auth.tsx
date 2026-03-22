import auth from '@react-native-firebase/auth';

export const registerUser = async (userName, email, password) => {
    try {
        const userCredential = await auth().createUserWithEmailAndPassword(email, password);
        await userCredential.user.updateProfile({
            displayName: userName,
        });
        //await userCredential.user.sendEmailVerification();
        return userCredential.user;
    } catch (error) {
        let errorMessage;
        switch (error.code) {
            case 'auth/email-already-in-use':
                errorMessage = 'This email is already in use. Please use a different email address.';
                break;
            case 'auth/invalid-email':
                errorMessage = 'Invalid Email address.';
                break;
            case 'auth/weak-password':
                errorMessage = 'Password is too weak, Please use at least 6 characters';
                break;
            default:
                errorMessage = 'An unknown error occured'
                break;
        }
        throw new Error(errorMessage);
    }
}

export const loginUser = async (email, password) => {
    try {
        const userCredential = await auth().signInWithEmailAndPassword(email, password);
        const userDetails = userCredential.user;
        return { userDetails };
    } catch (error) {
        let errorMessage;
        switch (error.code) {
            case 'auth/wrong': errorMessage = 'Incorrect Password';
                break;
            case 'auth/user-not-found': errorMessage = 'No user found';
                break;
            default:
                errorMessage = 'An unkown error occured'
                break;
        }
        throw new Error(errorMessage);
    }
}


export const sendPasswordReset = async (email) => {
    try {
        await auth().sendPasswordResetEmail(email);
    } catch (error) {
        let errorMessage;
        switch (error.code) {
            case 'auth/user-not-found': errorMessage = 'This user does not exit';
                break;
            case 'auth/invalid-email': errorMessage = 'Invalid email address';
                break;
            default:
                errorMessage = 'An unkown error occured'
                break;
        }
        throw new Error(errorMessage);
    }
}