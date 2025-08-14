import "./HeaderTitle.css";
const HeaderTitle = () => {
    return (
        <svg
            width="614"
            height="390"
            viewBox="0 0 614 390"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="header__title"
        >
            <defs>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Maven+Pro:wght@500&display=swap');
                </style>
            </defs>
            <g id="text">
                <text x="65" y="106" fontFamily="'Maven Pro', sans-serif" fontSize="75" fontWeight="500" fill="#9DC88D">Backend,</text>
                <text x="65" y="191" fontFamily="'Maven Pro', sans-serif" fontSize="75" fontWeight="500" fill="#9DC88D">API Engineering,</text>
                <text x="65" y="277" fontFamily="'Maven Pro', sans-serif" fontSize="75" fontWeight="500" fill="#9DC88D">MERN Stack.</text>
            </g>

            <g id="cursor">
                <path
                    d="M453.383 343L448 317L471 331L459.745 333.5L453.383 343Z"
                    fill="#164A41"
                    stroke="#9DC88D"
                    strokeWidth="2"
                />
                <path
                    d="M587 358C587 349.716 580.284 343 572 343H484.932C476.648 343 469.932 349.716 469.932 358V361C469.932 369.284 476.648 376 484.932 376H572C580.284 376 587 369.284 587 361V358Z"
                    fill="#4D774E"
                />
                <text x="480" y="363" fontSize="15" fill="#9DC88D">saikat Ghorai</text>
            </g>
        </svg>
    );
};

export default HeaderTitle;