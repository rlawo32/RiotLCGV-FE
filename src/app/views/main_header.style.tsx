import styled, { keyframes } from "styled-components";

const newBadgeBounce = keyframes`
    0%, 60%, 100% { transform: translateX(-50%) translateY(0); }
    15%, 35% { transform: translateX(-50%) translateY(-3px); }
    25%, 45% { transform: translateX(-50%) translateY(0); }
`;

export const MainHeader = styled('div')`
    position: relative;
    width: 100%;
    max-width: 928px;
    min-width: 0;
    flex-shrink: 0;
    padding: 6px 12px;
    margin: 10px auto 30px;
    border-bottom: 1px solid rgba(98, 101, 245, 0.22);
    background: linear-gradient(
            180deg,
            rgba(18, 15, 30, 0.98) 0%,
            rgba(10, 8, 18, 0.98) 100%);
    overflow: visible;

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
        gap: 28px 6px;
        width: 100%;
        min-width: 0;
    }

    @media (max-width: 768px) {
        padding: 4px 6px;
    }

    @media (max-width: 480px) {
        padding: 6px 2px;
        margin: 0 auto 30px;
    }
`;

export const HeaderItem = styled('button')<{$selected:boolean}>`
    flex: 1 0 80px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 54px;
    min-width: 0;
    padding: 0 10px 8px;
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

    .new_badge {
        position: absolute;
        top: calc(100% - 3px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
        padding: 3px 8px;
        border: 1px solid #ffb5c4;
        border-radius: 6px;
        background: linear-gradient(135deg, #ff3970, #ff765e);
        box-shadow: 0 2px 8px rgba(255, 57, 112, 0.4);
        font-size: 9px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: .3px;
        color: #ffffff;
        pointer-events: none;
        animation: ${newBadgeBounce} 3s ease-in-out infinite;

        &::before {
            content: '';
            position: absolute;
            top: -5px;
            left: 50%;
            transform: translateX(-50%);
            border-right: 5px solid transparent;
            border-bottom: 5px solid #ff5869;
            border-left: 5px solid transparent;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .new_badge { animation: none; }
    }

    @media (max-width: 768px) {
        flex-basis: 72px;
        padding: 0 6px 8px;
        font-size: 1.2rem;
    }

    @media (max-width: 600px) {
        flex-basis: calc((100% - 18px) / 4);
    }

    @media (max-width: 480px) {
        height: 54px;
        padding: 0 4px 8px;
        font-size: 1.1rem;

        .new_badge { padding: 3px 6px; font-size: 8px; }
    }
`;
