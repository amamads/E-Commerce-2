type Props = {
    width?: number
    height?: number
    className?: string
}

// export default function AMSLogo({ width = 320, height = 140 }: Props) {
export default function AMSLogo({ width = 80, height = 35, className }: Props) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 320 140"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="amsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2AFADF" />
                    <stop offset="70%" stopColor="#4C83FF" />
                </linearGradient>
            </defs>

            <text
                x="50%"
                y="55%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Montserrat, Poppins, Arial, sans-serif"
                fontSize="96"
                fontWeight="800"
                letterSpacing="6"
                fill="url(#amsGradient)"
                stroke="#0B1020"
                strokeWidth="2.5"
            >
                AMS
            </text>
        </svg>
    )
}
