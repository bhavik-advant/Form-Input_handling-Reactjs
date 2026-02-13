import Input from "./Input";
import { hasMinLength, isEmail, isNotEmpty } from "../util/validation";
import { useInput } from "../hooks/useInput";

export default function StateLogin() {
    // const [enteredEmail , setEnteredEmail] = useState('');
    // const [enteredPassword , setEnteredPassword] = useState('');

    // const [enteredValues, setEnteredValues] = useState({
    //     email: '',
    //     password: ''
    // })
    // const [didEdit, setDidEdit] = useState({
    //     email: false,
    //     password: false
    // })


    // function handleInputChange(identifier, value) {
    //     setEnteredValues((prevValues) => ({
    //         ...prevValues,
    //         [identifier]: value
    //     }))
    //     setDidEdit((prevEdit) => ({
    //         ...prevEdit,
    //         [identifier]: false
    //     }))

    // }

    // function handleInputBlur(identifier) {
    //     setDidEdit((prevEdit) => ({
    //         ...prevEdit,
    //         [identifier]: true
    //     }))
    // }

    // function handleEmailChange(event){
    //   setEnteredEmail(event.target.value);
    // }

    // function handlePasswordChange(event){
    //   setEnteredPassword(event.target.value);
    // }
    // const emailIsInValid = didEdit.email && !isEmail(enteredValues.email) && !isNotEmpty(enteredValues.email)
    // const passwordIsInValid = didEdit.password && !hasMinLength(enteredValues.password, 6)

    const {value : emailValue , handleInputBlur : handleEmailBlur , handleInputChange : handleEmailChange ,hasError :emailHasError} = useInput('',(value)=> {return isEmail(value) && isNotEmpty(value)})

    const {value : passwordValue , handleInputBlur : handlePasswordBlur , handleInputChange : handlePasswordChange ,hasError :passwordHasError} = useInput("",(value)=>{hasMinLength(value , 6)})

    function handleSubmit(event) {
        event.preventDefault();
        console.log(enteredValues);

        if(emailHasError || passwordHasError){
            return;
        }
        // console.log('User PASS : '+ enteredPassword);
        // setEnteredValues({
        //     email: '',
        //     password: ''
        //   })
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>

            <div className="control-row">
                <Input
                    label="Email"
                    id="email"
                    name="email"
                    type="email"
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                    value={emailValue}
                    error={emailHasError && 'Please enter a valid email'}
                />
                {/* <div className="control no-margin">
                    <label htmlFor="email">Email</label>
                    <input
                    onChange={(event) => handleInputChange('email', event.target.value)}
                    value={enteredValues.email}
                    onBlur={()=>handleInputBlur('email')}
                    id="email"
                    type="email"
                    name="email" />
                    <div className="control-error">{emailIsInValid && <p>Please enter a valid email address</p>}</div>
                    </div> */}

                <Input
                    label="Password"
                    id="password"
                    name="password"
                    type="password"
                    onChange={handlePasswordChange}
                    onBlur={handlePasswordBlur}
                    value={passwordValue}
                    error={passwordHasError && 'Please enter a valid password'}
                />

                {/* <div className="control no-margin">
                    <label htmlFor="password">Password</label>
                    <input
                        onChange={(event) => handleInputChange('password', event.target.value)}
                        value={enteredValues.password}
                        id="password"
                        type="password"
                        name="password" />
                </div> */}
            </div>

            <p className="form-actions">
                <button className="button button-flat">Reset</button>
                <button className="button">Login</button>
            </p>
        </form>
    );
}


// 1st approach
{/* <button type="button" className="button" onClick={handleSubmit}>Login</button> */ }
// if we use the button without changing its default type="submit" to type="button" 
// the page gets reload after clicking the button and 
// also the default behaviour of the form tag i to submit received input data to the ServiceWorkerRegistration
// to prevent this we use the type="button" that is one way to avoid this


// 2 nd approach to avoid the reload  
// use the onSubmit={function name} in the form tag as shown below 
{/* <form onSubmit={handleSubmit}> */ }
// and keep the button clean as shown below
{/* <button className="button">Login</button> */ }
// and also hve to add event.preventDefault() to avoid refresh in the 2nd approach
// as shown below
// function handleSubmit(event){
//   event.preventDefault();
//   console.log('submitted');
// }