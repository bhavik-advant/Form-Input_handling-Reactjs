import { useRef, useState } from "react";

export default function Login() {
  const [emailIsInvalid , setEmailIsInValid] = useState(false)
  const email = useRef()
  const password = useRef()
 
  function handleSubmit(event){
    event.preventDefault();  
    const enteredEmail = email.current.value;
    const enteredPassword = password.current.value;

    const emailIsValid = enteredEmail.includes('@')
    if(!emailIsValid){
      setEmailIsInValid(true)
      return;
    }
    setEmailIsInValid(false)

    // console.log(enteredEmail);
    // console.log(enteredPassword);

    // email.current.value = '' 
    // password.current.value = '' 
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input 
            ref={email}
            id="email" 
            // type="email" 
            name="email" />
            <div className="control-error">{emailIsInvalid && <p>Please enter a valid email</p>}</div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input 
            ref={password}
            id="password" 
            type="password" 
            name="password" />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}


// 1st approach
{/* <button type="button" className="button" onClick={handleSubmit}>Login</button> */}
// if we use the button without changing its default type="submit" to type="button" 
// the page gets reload after clicking the button and 
// also the default behaviour of the form tag i to submit received input data to the ServiceWorkerRegistration
// to prevent this we use the type="button" that is one way to avoid this


// 2 nd approach to avoid the reload  
// use the onSubmit={function name} in the form tag as shown below 
{/* <form onSubmit={handleSubmit}> */}
// and keep the button clean as shown below
{/* <button className="button">Login</button> */}
// and also hve to add event.preventDefault() to avoid refresh in the 2nd approach 
// as shown below
// function handleSubmit(event){
//   event.preventDefault();
//   console.log('submitted');
// }