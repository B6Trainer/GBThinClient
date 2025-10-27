import { useRef, useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
// import { faCheck, faTimes, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { XSquare,Check2Square , ArrowClockwise, InfoCircle,InfoCircleFill} from 'react-bootstrap-icons';


import { SUCCESS_CODE } from "@/appcomponents/components/utils/errorcodes.jsx";
import MessageDisplay from "@/appcomponents/components/common/messagedisplay.jsx";

import PasswordExt from "@/appcomponents/components/utils/passwordext.jsx";
import GeneralAPI from "@/appcomponents/components/api/generalapi.jsx";


const USER_REGEX = /^[A-z][A-z0-9-_]{1,23}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%.]).{8,24}$/;

const compName='Signup';
const Signup = () => {

    //const {publicPost} = Webservice();
    const { sponsorid } = useParams();
    const {signUp} = GeneralAPI();

    const [signUpData, setSignUpData] = useState({
        firstName:'', 
        lastName: '', 
        password: '',
        confPassword: '',
        email: '' ,
        sponsor_id:sponsorid
     });

  
    const saveFormData = ( name, value) => {
 
      setSignUpData((prevSignUpData) => ({
      ...prevSignUpData,[name]: value,
      })); 
  
    };
  
    const handleFormData = (e) => {
      const { id, value } = e.target;    
      saveFormData(id, value);  
    };

    const userRef = useRef();    
    const pwdRef = useRef();
    const errRef = useRef();

    //const [firstName, setFirstName] = useState('');
    const [validFirstName, setValidName] = useState(false);
    const [userFocus, setUserFocus] = useState(false);
    
    //const [lastname, setLastname] = useState('');
    const [validlastname, setValidlastname] = useState(false);
    const [lastnamefocus, setLastnamefocus] = useState(false);

   // const [email, setEmail] = useState('');
    const [validEmail, setValidEmail] = useState(false);
    const [emailFocus, setEmailFocus] = useState(false);

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
   // const [success, setSuccess] = useState(false);


    useEffect(() => {
        //userRef.current.focus();
        //setSuccessMessage('');
    }, [])

    useEffect(() => {
        setValidName(USER_REGEX.test(signUpData.firstName));
    }, [signUpData.firstName])

    useEffect(() => {
        setValidlastname(USER_REGEX.test(signUpData.lastName));
    }, [signUpData.lastName])

    useEffect(() => {
        if(signUpData.email){
            setValidEmail(true);//Need add regex for email
        }
        
    }, [signUpData.email])



    useEffect(() => {
        setErrorMessage('');
    }, [signUpData.firstName,signUpData.email,signUpData.lastName])

    const htmlString=`<br />
    Enter the preferred value.<br />
    2 to 24 characters.<br />
    Must begin with a letter.<br />
    Letters, numbers allowed.`;

    const handleSubmit = async (e) => {
        e.preventDefault();


        var pwd=(pwdRef.current.getPassword) ? pwdRef.current.getPassword():signal.password ;  
        var matchPwd=(pwdRef.current.getMatchPassword) ?pwdRef.current.getMatchPassword():signal.confPassword ;  
        var validPwd=(pwdRef.current.getValidPwd) ?pwdRef.current.getValidPwd():false;  
        const v1 = USER_REGEX.test(signUpData.firstName);
        const v2 = PWD_REGEX.test(pwd);
        if (!v1 || !v2 || !validPwd) {
            setErrorMessage("Invalid Signup details");
            return;
        }
        try {

            const signupDetails = {
                firstname: signUpData.firstName, 
                lastname: signUpData.lastName, 
                password: pwd,
                confpassword: matchPwd,
                email: signUpData.email  ,
                sponsor_id:sponsorid                               
            };


            const responsedata = await signUp( signupDetails);
            if(responsedata.responseCode== SUCCESS_CODE){
                setSuccessMessage(responsedata.responseMessage+' Please login');                
                setErrorMessage('');
            }else {
                setErrorMessage(responsedata.responseMessage);
                setSuccessMessage('');
            }
            
        } catch (err) {
            setSuccessMessage('');            
            if (!err?.response) {
                setErrorMessage('No Server Response');
            } else if (err.response?.status === 409) {
                setErrorMessage('Username Taken');
            } else {
                setErrorMessage('Registration Failed')
            }
            
        }
    }

    return (
        <>
              {console.log(compName+': Rendering  : ',sponsorid)}
            {
                    <div className="container-fluid mt-5 pt-3">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-8">
                                
                                <h4 className="m-0 text-uppercase font-weight-bold">Account Registration</h4>

                                <hr/>
                                <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>
                                
                                <div className="border border-top-1 p-4 mb-3">

                                <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="font-weight-bold mb-3">Account Details</h6>  
                                    {sponsorid && 
                                        <>                            
                                            <p>Sponsor Id: {sponsorid}</p> 
                                        </>
                                    }

                                </div>
                                    
                                    <form onSubmit={handleSubmit}>
                                       

                                        <div className="form-row">
                                                <div className="col-md-6">
                                                <div className="form-group">
                                                
                                                    <label htmlFor="email">
                                                            Email Id:
                                                            {/*<FontAwesomeIcon icon={faCheck} className={validEmail ? "valid" : "hide"} />
                                                            <FontAwesomeIcon icon={faTimes} className={validEmail || !signUpData.email ? "hide" : "invalid"} />
                                */}
                                                    </label>
                                                    
                                                    <input className="form-control p-1" 
                                                        type="text"
                                                        id="email"
                                                       // ref={userRef}
                                                        autoComplete="off"
                                                        onChange={handleFormData}
                                                        value={signUpData.email}
                                                        required
                                                        aria-invalid={validEmail ? "false" : "true"}
                                                        aria-describedby="emailnote"
                                                        onFocus={() => setEmailFocus(true)}
                                                        onBlur={() => setEmailFocus(false)}
                                                    />
                                                    <p id="emailnote" className={emailFocus && signUpData.email && !validEmail ? "instructions" : "offscreen"}>
                                                        <InfoCircle/><br />
                                                        Enter the preferred Email id.<br />
                                                        Email id will be your login id<br />                                                        
                                                        Please follow the format of email id.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">

                                                </div>
                                                
                                            </div>
                                        </div>

                                        <div className="form-row">
                                                <div className="col-md-6">
                                                <div className="form-group">

                                                <label htmlFor="firstName">
                                                            First name:
{/* 
                                                            <FontAwesomeIcon icon={faCheck} className={validFirstName ? "valid" : "hide"} />
                                                           <FontAwesomeIcon icon={faTimes} className={validFirstName || !signUpData.firstName ? "hide" : "invalid"} />
                                                            */}
                                                </label>
                                                <input className="form-control p-1" 
                                                            type="text"
                                                            id="firstName"
                                                            ref={userRef}
                                                            autoComplete="off"
                                                            onChange={handleFormData}
                                                            value={signUpData.firstName}
                                                            required
                                                            aria-invalid={validFirstName ? "false" : "true"}
                                                            aria-describedby="ufnnote"
                                                            onFocus={() => setUserFocus(true)}
                                                            onBlur={() => setUserFocus(false)}
                                                        />
                                                        <p id="ufnnote" className={userFocus && firstName && !validFirstName ? "instructions" : "offscreen"}>                                                        
                                                            <InfoCircle/>
                                                            <span dangerouslySetInnerHTML={{ __html: htmlString }} />                                                        
                                                        </p>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">

                                                <label htmlFor="lastName">
                                                            Last name:
                                               
                                                            {/* <FontAwesomeIcon icon={faCheck} className={validlastname ? "valid" : "hide"} />
                                                            <FontAwesomeIcon icon={faTimes} className={validlastname || !signUpData.lastName ? "hide" : "invalid"} />
                                                */}
                                                </label>
                                                    <input className="form-control p-1" 
                                                            type="text"
                                                            id="lastName"
                                                            ref={userRef}
                                                            autoComplete="off"
                                                            onChange={handleFormData}
                                                            value={signUpData.lastName}
                                                            required
                                                            aria-invalid={validlastname ? "false" : "true"}
                                                            aria-describedby="ulnnote"
                                                            onFocus={() => setLastnamefocus(true)}
                                                            onBlur={() => setLastnamefocus(false)}
                                                        />
                                                        <p id="ulnnote" className={lastnamefocus && signUpData.lastName && !validlastname ? "instructions" : "offscreen"}>
                                                            <InfoCircle/>
                                                            <span dangerouslySetInnerHTML={{ __html: htmlString }} />
                                                        </p>
                                                </div>
                                                
                                            </div>
                                        </div>
                                        
                                   
                                        <PasswordExt ref={pwdRef} pwdName ={"password"} confPwdName={"confirmpwd"} />

                                        <button className="btn btn-primary font-weight-semi-bold px-4" style={{height: '40px'}}
                                            disabled={!validFirstName || !validEmail ? true : false}>Sign Up</button>
                                </form>
                                <p>
                                    Already registered?<br />
                                    <span className="line">
                                        
                                        <a href="/login" className='text-body'>Sign In</a>
                                    </span>
                                </p>

                                    

                                </div>
                            </div>
                            <div className="col-lg-4">

                            </div>
                        </div>
                    </div>
                    </div>

            }
        </>
    )
}

export default Signup