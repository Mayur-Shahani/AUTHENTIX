import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const PasswordInput = ({ className = "", ...inputProps }) => {
    const [visible, setVisible] = useState(false);

    return (
        <div className="password-input-wrapper">
            <input
                {...inputProps}
                className={`password-input ${className}`.trim()}
                type={visible ? "text" : "password"}
            />
            <button
                type="button"
                className="password-visibility-toggle"
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                onClick={() => setVisible((current) => !current)}
            >
                {visible ? (
                    <EyeOff size={18} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                    <Eye size={18} strokeWidth={1.8} aria-hidden="true" />
                )}
            </button>
        </div>
    );
};

export default PasswordInput;
