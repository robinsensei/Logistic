import React, { useState, useEffect } from "react";
import VerticalProgressStepper from "../components/VerticalProgressStepper";
import styles from "../styles/RoutePage.module.css";

const ROUTES = [
  "Route 1: Quezon City Hall to Cubao P. Tuazon corner Gen. P. Romulo Ave. (and vice versa)",
  "Route 2: QC Hall to Litex (and vice versa)",
  "Route 3: Welcome Rotonda to Aurora Blvd. cor. Katipunan Ave. (and vice versa)",
  "Route 4: QC Hall to Gen. Luis via SB Road (and vice versa)",
  "Route 5: QC Hall to Mindanao Ave. cor. Quirino Highway (and vice versa)",
  "Route 6: QC Hall to LRT 2 Gilmore (and vice versa)",
  "Route 7: QC Hall to E. Rodriguez Jr. Ave cor. Ortigas Ave. (and vice versa)",
  "Route 8: QC Hall to LRT 1 Roosevelt to QC Hall. (and vice-versa)",
];

const LANDMARKS = [
  // Route 1
  ["Quezon City Hall", "Philippine Heart Center", "East Avenue Medical Center", "Gateway Mall", "Araneta Coliseum", "Cubao P. Tuazon"],
  // Route 2
  ["Quezon City Hall", "Commonwealth Market", "Sandiganbayan", "Batasang Pambansa Complex", "Litex"],
  // Route 3
  ["Welcome Rotonda", "E. Rodriguez Sr. Avenue", "St. Luke's Medical Center", "Trinity University of Asia", "Araneta City", "Aurora Blvd. cor. Katipunan Ave."],
  // Route 4
  ["Quezon City Hall", "Tandang Sora Avenue", "Sauyo Road", "Gen. Luis Street"],
  // Route 5
  ["Quezon City Hall", "SM City North EDSA", "Trinoma", "Mindanao Avenue", "Quirino Highway"],
  // Route 6
  ["Quezon City Hall", "Tomas Morato Avenue", "Scout Circle", "LRT 2 Gilmore Station"],
  // Route 7
  ["Quezon City Hall", "Eastwood City", "Tiendesitas", "Ortigas Center", "E. Rodriguez Jr. Ave cor. Ortigas Ave."],
  // Route 8
  ["Quezon City Hall", "Veterans Memorial Medical Center", "SM City North EDSA", "LRT 1 Roosevelt Station"],
];

const RoutesPage = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {

    document.body.style.margin = "0";


    return () => {
      document.body.style.margin = "";
    };
  }, []);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.mainContentWrapper}>
        <div className={styles.contentCard}>
          <h2 className={styles.header}>Bus Route Progress</h2>
          <VerticalProgressStepper
            steps={ROUTES}
            currentStep={currentStep}
            onStepClick={setCurrentStep}
          />
        </div>
        <div className={styles.landmarksCard}>
          <h3 className={styles.landmarksHeader}>Landmarks</h3>
          <ul className={styles.landmarksList}>
            {LANDMARKS[currentStep].map((landmark, index) => (
              <li key={index} className={styles.landmarkItem}>
                {landmark}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RoutesPage;