
import { NavLink, useRouteError } from "react-router-dom";
import Lottie from 'lottie-react';
import errorAni from '../api/Lonely 404.json'
import './styles/Error.css';
import { memo } from "react";

const Error = memo(() => {
  
    const error = useRouteError()

    return(
       <div className="error-page">
            <Lottie 
                animationData={errorAni}
                loop
                autoplay
                className="error-animation"
            />
            <h1>Oops! An error occurred.</h1>
            {error && <p>{error.data || error.statusText || "Page not found."}</p>}
            <NavLink to="/">
                <button>Go Home</button>
            </NavLink>
        </div>

    )
})

export default Error
