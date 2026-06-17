export default function AuthAurora() {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
        >
            {/* Green glow - top-left */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '68vmax',
                    height: '68vmax',
                    top: '-24vmax',
                    left: '-22vmax',
                    background: 'radial-gradient(circle, rgba(138,203,136,0.85) 0%, rgba(138,203,136,0.35) 38%, transparent 72%)',
                    filter: 'blur(90px)',
                    opacity: 0.55,
                    animation: 'driftGreen1 26s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
                }}
            />
            {/* Orange glow - bottom-right */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '68vmax',
                    height: '68vmax',
                    bottom: '-24vmax',
                    right: '-22vmax',
                    background: 'radial-gradient(circle, rgba(255,191,70,0.85) 0%, rgba(255,191,70,0.35) 38%, transparent 72%)',
                    filter: 'blur(90px)',
                    opacity: 0.5,
                    animation: 'driftOrange1 30s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
                }}
            />
            {/* Green echo - top-left smaller */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '42vmax',
                    height: '42vmax',
                    top: '-6vmax',
                    left: '4vmax',
                    background: 'radial-gradient(circle, rgba(138,203,136,0.6) 0%, transparent 70%)',
                    filter: 'blur(90px)',
                    opacity: 0.35,
                    animation: 'driftGreen2 22s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
                }}
            />
            {/* Orange echo - bottom-right smaller */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '42vmax',
                    height: '42vmax',
                    bottom: '-6vmax',
                    right: '4vmax',
                    background: 'radial-gradient(circle, rgba(255,191,70,0.6) 0%, transparent 70%)',
                    filter: 'blur(90px)',
                    opacity: 0.32,
                    animation: 'driftOrange2 24s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
                }}
            />
            {/* Gray undertone - center */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '85vmax',
                    height: '85vmax',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'radial-gradient(circle, rgba(87,87,97,0.5) 0%, transparent 65%)',
                    filter: 'blur(90px)',
                    opacity: 0.12,
                    animation: 'driftGray 34s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
                }}
            />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap');
                @keyframes driftGreen1 {
                    0%   { transform: translate(0, 0) scale(1); opacity: 0.5; }
                    25%  { transform: translate(4vmax, 3vmax) scale(1.08); opacity: 0.6; }
                    50%  { transform: translate(7vmax, -2vmax) scale(0.97); opacity: 0.45; }
                    75%  { transform: translate(2vmax, 5vmax) scale(1.04); opacity: 0.58; }
                    100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
                }
                @keyframes driftOrange1 {
                    0%   { transform: translate(0, 0) scale(1); opacity: 0.45; }
                    25%  { transform: translate(-5vmax, -3vmax) scale(1.06); opacity: 0.55; }
                    50%  { transform: translate(-3vmax, 4vmax) scale(0.96); opacity: 0.4; }
                    75%  { transform: translate(-6vmax, -1vmax) scale(1.05); opacity: 0.52; }
                    100% { transform: translate(0, 0) scale(1); opacity: 0.45; }
                }
                @keyframes driftGreen2 {
                    0%   { transform: translate(0, 0) scale(1); opacity: 0.3; }
                    33%  { transform: translate(3vmax, -4vmax) scale(1.1); opacity: 0.38; }
                    66%  { transform: translate(-2vmax, 3vmax) scale(0.92); opacity: 0.26; }
                    100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
                }
                @keyframes driftOrange2 {
                    0%   { transform: translate(0, 0) scale(1); opacity: 0.28; }
                    33%  { transform: translate(-4vmax, 3vmax) scale(1.1); opacity: 0.36; }
                    66%  { transform: translate(2vmax, -3vmax) scale(0.9); opacity: 0.22; }
                    100% { transform: translate(0, 0) scale(1); opacity: 0.28; }
                }
                @keyframes driftGray {
                    0%   { transform: translate(-50%, -50%) scale(1); opacity: 0.1; }
                    50%  { transform: translate(-50%, -50%) scale(1.12); opacity: 0.15; }
                    100% { transform: translate(-50%, -50%) scale(1); opacity: 0.1; }
                }
            `}</style>
        </div>
    );
}
