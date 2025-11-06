import React from 'react';
import './Css/Loginsignup.css'

const Loginsignup =(props)=> {
    return (
        <div className ="loginsignup">
            <div className='loginsignup-container'>
                <h1>Sign up</h1>
                <div className='loginsignup-fields'>
                    <input type='text' placeholder='Your Name'/>
                     <input type='email' placeholder='Email address'/>
                      <input type='password' placeholder='password'/>

                </div>
                <button>Contiue</button>
                <p className='loginsignup-login'>
                    Already having an account? <span>Login here </span></p>
                    <div className='loginsignup-agree'>
                        <input type='checkbox' name='' id=''/>
                        <p> By countinuing, i agree to the terms of use & privacy policy.</p>

                    </div>
                

            </div>
            
        </div>
    );
}

export default Loginsignup;