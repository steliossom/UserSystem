import styles from "./Dashboard.module.css";
import { useEffect, useRef, useState } from "react";
import type { UserResponseDTO } from "../types/types";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const [user, setUser] = useState<UserResponseDTO | null>(null);
    const [loading, setLoading] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const popupRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();


    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            try {
                const response = await fetch("http://localhost:8080/api/users/me", {
                    method: "GET",
                    credentials: "include"
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        navigate("/sign-in");
                        return;
                    }

                    console.error("HTTP error:", response.status);
                    return;
                }

                const data = await response.json();
                setUser(data);

            } catch (error) {
                console.error("Error fetching user:", error);
            } finally {
                setLoading(false);
            }
        };

        const consent = localStorage.getItem("cookieConsent") === "true";

        if (!consent) {
            navigate("/first-time");
            return;
        }

        fetchUser(); // ✅ ΜΟΝΟ εδώ καλείται
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                popupRef.current &&
                !popupRef.current.contains(event.target as Node)
            ) {
                setShowProfile(false);
            }
        };

        if (showProfile) {
            document.addEventListener("click", handleClickOutside);
        }

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [showProfile]);

    const handleLogout = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8080/api/auth/logout", {
                method: "POST",
                credentials: "include" // ΠΟΛΥ σημαντικό αν χρησιμοποιείς session
            });

            if (response.ok) {
                console.log("Logout successful");

                // redirect στο login page
                globalThis.location.href = "/sign-in";
            } else {
                console.error("Logout failed");
            }

        } catch (error) {
            console.error("Error during logout:", error);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className={styles.username}>
                <button
                    className={styles.profile}
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowProfile(prev => !prev);
                    }}
                >
                    {user?.photoUrl ? (
                        <img
                            src={`http://localhost:8080/${encodeURI(user.photoUrl.replaceAll("\\", "/"))}`}
                            alt={`${user.username} profile`}
                            className={styles.avatar}
                        />
                    ) : (
                        <div className={styles.defaultAvatar}>👤</div>
                    )}
                </button>
            </div>

            {showProfile && user && (
                <div
                    ref={popupRef}
                    className={styles.profilePopup}
                >
                    <div className={styles.profileCard}>

                        {user.photoUrl && user.photoUrl.trim() !== "" ? (
                            <img
                                src={`http://localhost:8080/${encodeURI(user.photoUrl.replaceAll("\\", "/"))}`}
                                alt={`${user.username} profile`}
                                className={styles.largeAvatar}
                            />
                        ) : (
                            <div className={styles.largeDefaultAvatar}>👤</div>
                        )}

                        <h3>{user.username}</h3>
                        <p>{user.fullName}</p>
                        <p>{user.email}</p>
                        <p>
                            Last login:{" "}
                            {new Date(user.lastLogin).toLocaleString()}
                        </p>

                        <button className={styles.settingsButton}
                            onClick={() => navigate("/settings")}>
                            Settings
                        </button>
                        <button
                            className={styles.logoutButton}
                            onClick={handleLogout}
                            disabled={loading}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard