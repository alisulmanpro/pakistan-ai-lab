import LiquidEther from "../LiquidEther";

const Background = () => {
    return (
        <div className="z-[-99999] top-0 left-0" style={{ width: '100vw', height: "100vh", position: 'absolute' }}>
            <LiquidEther
                colors={['#5227FF', '#FF9FFC', '#B19EEF']}
                mouseForce={20}
                cursorSize={100}
                isViscous={true}
                viscous={30}
                iterationsViscous={32}
                iterationsPoisson={32}
                resolution={0.5}
                isBounce={true}
                autoDemo={true}
                autoSpeed={0.25}
                autoIntensity={2.2}
                takeoverDuration={0.25}
                autoResumeDelay={3000}
                autoRampDuration={0.6}
            />
        </div>
    )
}

export default Background
