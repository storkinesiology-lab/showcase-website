import { useNavigate } from "react-router";
import { Location, useLocation } from "../../app/providers/locationProvider";
import { Button } from "../../components/ui/button";
import styles from "./index.module.scss";

export const ThankYou = () => {
    const { setLocation } = useLocation();
    setLocation(Location.Membership);

    const navigate = useNavigate();

    return (
        <div className={styles.thankYou}>
            <h1 className={styles.title}>Thank you!</h1>
            <p className={styles.message}>
                Your payment has been received. Thank you for supporting STORK.
            </p>
            <p className={styles.message}>
                A confirmation email with your receipt is on its way.
            </p>
            <div className={styles.actions}>
                <Button color="green" selected={true} onClick={() => navigate('/')}>
                    Back to home
                </Button>
            </div>
        </div>
    );
};
