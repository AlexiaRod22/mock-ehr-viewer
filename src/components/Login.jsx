function Login({login, demoLogin}){
    return(
        <div className="login-container">
            <h1>Ontario Health EHR Viewer</h1>
            <br/>
            <p>Please sign in to continue</p>
            <br/>
            <div className="d-flex flex-column gap-3 align-items-center">
                <button onClick={login}>
                    Sign in with Okta
                </button>

                <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={demoLogin}
                >
                    Demo Sign In
                </button>
            </div>

        </div>
    );
}

export default Login;