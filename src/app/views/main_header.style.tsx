import styled from "styled-components";

export const MainHeader = styled('div')`
    position: relative;
    width: 100%;
    max-width: 1024px;
    min-width: 0;
    flex-shrink: 0;
    padding: 6px 12px;
    margin: 10px auto 9px;
    border-bottom: 1px solid rgba(98, 101, 245, 0.22);
    background: linear-gradient(
            180deg,
            rgba(18, 15, 30, 0.98) 0%,
            rgba(10, 8, 18, 0.98) 100%);
    overflow: hidden;

    &::before {
        content: "";
        position: absolute;
        left: 10%;
        bottom: -1px;
        width: 80%;
        height: 1px;
        background: linear-gradient(
                90deg,
                transparent 0%,
                rgba(98, 101, 245, 0.15) 10%,
                rgba(98, 101, 245, 0.8) 50%,
                rgba(98, 101, 245, 0.15) 90%,
                transparent 100%);
        box-shadow: 0 0 6px rgba(98, 101, 245, 0.8),
                    0 0 14px rgba(98, 101, 245, 0.5),
                    0 0 30px rgba(98, 101, 245, 0.25);
    }

    .header_glow {
        position: absolute;
        left: 50%;
        bottom: -20px;
        transform: translateX(-50%);
        width: 60%;
        height: 40px;
        background: radial-gradient(
                ellipse,
                rgba(98, 101, 245, 0.35) 0%,
                rgba(98, 101, 245, 0.12) 35%,
                transparent 70%);
        filter: blur(18px);
        pointer-events: none;
    }

    .header_container {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
    }

    @media (max-width: 768px) {
        padding: 4px 6px;
    }

    @media (max-width: 480px) {
        padding: 6px 2px;
        margin: 0 auto 10px;
    }
`;

export const HeaderItem = styled('button')<{$selected:boolean}>`
    flex: 1 0 80px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 46px;
    min-width: 0;
    padding: 0 10px;
    gap: 2px;
    border: 1px solid ${({ $selected }) => $selected ? 'rgba(110, 154, 255, 0.5)' : 'transparent'};
    border-radius: 8px;
    background: ${({ $selected }) => $selected ? 'rgba(65, 105, 190, 0.2)' : 'transparent'};
    font-size: 1.4rem;
    color: ${({ $selected }) => $selected ? '#a8c6ff' : 'rgba(220, 225, 235, 0.85)'};
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
    
    &:hover {
        color: #a8c6ff;
        background: rgba(65, 105, 190, 0.15);
        border-color: rgba(110, 154, 255, 0.3);
    }

    &:focus-visible {
        outline: 2px solid #6e9aff;
        outline-offset: -2px;
    }

    .btn_icon { flex-shrink: 0; }

    @media (max-width: 768px) {
        flex-basis: 72px;
        padding: 0 6px;
        font-size: 1.2rem;
    }

    @media (max-width: 600px) {
        flex-basis: calc((100% - 18px) / 4);
    }

    @media (max-width: 480px) {
        height: 48px;
        padding: 0 4px;
        font-size: 1.1rem;
    }
`;
