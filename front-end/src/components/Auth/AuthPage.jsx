import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, TextField } from "@mui/material";
import { login, register } from "../../store/authThunks";
import { clearAuthError } from "../../store/authReducer";

import "./AuthPage.css";

export default function Authpage() {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        const action = isRegister ? register : login;
        dispatch(action(username.trim(), password));
    };

    const switchMode = () => {
        dispatch(clearAuthError());
        setIsRegister(!isRegister);
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2 className="auth-title">
                    {isRegister ? "Create Account" : "Log in"}
                </h2>
                {error && (
                    <Alert severity="error" className="auth-error">
                        {error}
                    </Alert>
                )}
                <TextField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoFocus
                    required
                />
                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <Button type="submit" variant="contained" disabled={loading}>
                    {loading ? "Please wait..." : isRegister ? "Register" : "Log in"}
                </Button>
                <Button type="button" onClick={switchMode}>
                    {isRegister
                        ? "Already have an account? Log in"
                        : "No account? Register"}
                </Button>
            </form>
        </div>
    );
}
