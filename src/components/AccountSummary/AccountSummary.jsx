import { useState } from "react";
import "./AccountSummary.css";

const AccountSummary = ({ sections = [] }) => {
    const [expanded, setExpanded] = useState(["cash"]);

    const toggleSection = (id) => {
        setExpanded((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    return (
        <div className="account-summary">
            {sections.map((section) => {
                const isExpanded = expanded.includes(section.id);

                return (
                    <div className="account-section" key={section.id}>

                        <div
                            className="account-heading"
                            onClick={() => toggleSection(section.id)}
                        >
                            <div className="account-title">
                                <span className={`arrow ${isExpanded ? "open" : ""}`}>
                                    ▶
                                </span>

                                <span>{section.title}</span>
                            </div>

                            <strong>{section.balance}</strong>
                        </div>

                        {isExpanded && section.accounts && (
                            <div className="account-children">
                                {section.accounts.map((account, index) => (
                                    <div className="account-child" key={index}>
                                        <span>{account.name}</span>
                                        <span>{account.balance}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                    </div>
                );
            })}
        </div>
    );
};

export default AccountSummary;
