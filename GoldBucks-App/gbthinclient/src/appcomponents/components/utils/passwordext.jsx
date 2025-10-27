import React,{ useRef, useState, useEffect,forwardRef } from "react";

// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { InfoCircleFill,InfoCircle} from 'react-bootstrap-icons';

const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%.]).{8,24}$/;

const compName='PasswordExt';
const PasswordExt = forwardRef(

    ({pwdName,confPwdName},ref) => {


    const [pwd, setPwd] = useState('');
    const [validPwd, setValidPwd] = useState(false);
    const [pwdFocus, setPwdFocus] = useState(false);

    const [matchPwd, setMatchPwd] = useState('');
    const [validMatch, setValidMatch] = useState(false);
    const [matchFocus, setMatchFocus] = useState(false);

    
    const getPassword = () => {
        return pwd;
    };

    const getMatchPassword = () => {
        return matchPwd;
    };
    
    const getValidPwd = () => {
        return validMatch;
    };

    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
        getPassword,
        getValidPwd,
        getMatchPassword
      }));
 
  

    useEffect(() => {
        setValidPwd(PWD_REGEX.test(pwd));
        setValidMatch(pwd === matchPwd);
    }, [pwd, matchPwd])

   

    const pwdInstruction=`<br />
    Enter the preferred password.<br />
    Should be 8 to 24 characters.<br />
    Must include uppercase and lowercase letters, a number and a special character.<br />
    Allowed special characters: <span aria-label="exclamation mark">!</span> 
    <span aria-label="at symbol">@</span> <span aria-label="hashtag">#</span>                                                         
    <span aria-label="dollar sign">$</span> <span aria-label="percent">%</span>`;

    const matchPwdInstruction=`<br />
    Must match the password input field.`;


    return (
        <>
              {console.log(compName+': Rendering  : ')}
            {
               <>         

                                       <div className="form-row">
                                                <div className="col-md-6">
                                                <div className="form-group">
                                                        <label htmlFor={pwdName}>
                                                            Password:

                                                            {/* <FontAwesomeIcon icon={faCheck} className={validPwd ? "valid" : "hide"} />
                                                            <FontAwesomeIcon icon={faTimes} className={validPwd || !pwd ? "hide" : "invalid"} />
                                                         */}
                                                        </label>
                                                        <input className="form-control p-1" 
                                                            type="password"
                                                            id={pwdName}
                                                            placeholder="Your account password"
                                                            onChange={(e) => setPwd(e.target.value)}
                                                            value={pwd}
                                                            required
                                                            aria-invalid={validPwd ? "false" : "true"}
                                                            aria-describedby="pwdnote"
                                                            onFocus={() => setPwdFocus(true)}
                                                            onBlur={() => setPwdFocus(false)}
                                                        />
                                                        <p id="pwdnote" className={pwdFocus && !validPwd ? "instructions" : "offscreen"}>
                                                        <InfoCircle />
                                                            <span dangerouslySetInnerHTML={{ __html: pwdInstruction }} />
                                                        </p>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <label htmlFor={confPwdName}>
                                                        Confirm Password:

                                                        {/* <FontAwesomeIcon icon={faCheck} className={validMatch && matchPwd ? "valid" : "hide"} />
                                                        <FontAwesomeIcon icon={faTimes} className={validMatch || !matchPwd ? "hide" : "invalid"} />
                                                     */}
                                                    </label>
                                                    <input className="form-control p-1" 
                                                        type="password"
                                                        id={confPwdName}
                                                        placeholder="Re-Enter the password"
                                                        onChange={(e) => setMatchPwd(e.target.value)}
                                                        value={matchPwd}
                                                        required
                                                        aria-invalid={validMatch ? "false" : "true"}
                                                        aria-describedby="confirmnote"
                                                        onFocus={() => setMatchFocus(true)}
                                                        onBlur={() => setMatchFocus(false)}
                                                    />
                                                    <p id="confirmnote" className={matchFocus && !validMatch ? "instructions" : "offscreen"}>
                                                    <InfoCircle/>
                                                        <span dangerouslySetInnerHTML={{ __html: matchPwdInstruction }} />
                                                    </p>
                                                </div>
                                                
                                            </div>
                                        </div>


                </>
            }
        </>
    )
}

)

export default PasswordExt