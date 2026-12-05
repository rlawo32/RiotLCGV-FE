import styled from "styled-components";
import { bgColors, borderColors, textColors, media } from "./components_player/match_player_theme";

export const MatchChampion = styled('div')`
    position: relative;
    width: 100%;
    max-width: 928px;
    min-width: 0;
    padding: 16px 16px 24px;
    margin: 0 auto;
    border: 1px solid ${borderColors.default};
    border-radius: 10px;
    background: ${bgColors.main};
    color: ${textColors.main};

    .champion_box {
        width: 100%;
        padding: 24px 20px;
        border: 1px solid ${borderColors.default};
        border-radius: 6px;
        background: ${bgColors.sub};
    }

    .box_header {
        position: relative;
        padding: 0 0 20px 20px;
        border-bottom: 1px solid ${borderColors.default};

        &::before {
            content: '';
            position: absolute;
            top: 4px;
            left: 0;
            width: 5px;
            height: 54px;
            border-radius: 2px;
            background: #6e9aff;
        }
    }

    .header_caption {
        font-size: 1.2rem;
        font-weight: 600;
        letter-spacing: 1px;
        color: #6e9aff;
    }

    .header_title {
        margin: 4px 0;
        font-size: 2.8rem;
        font-weight: 700;
        line-height: 1.2;
        color: #d7e6ff;
    }

    .header_desc {
        margin: 0;
        font-size: 1.3rem;
        color: #8b9bb4;
        line-height: 1.5;
        word-break: keep-all;
        overflow-wrap: anywhere;
    }

    .champion_toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding: 16px 0;
        border-bottom: 1px solid ${borderColors.default};
    }

    .champion_summary {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
        min-width: 0;
    }

    .summary_info { min-width: 0; }

    .summary_icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        border: 1px solid #293d5c;
        border-radius: 8px;
        background: #101e33;
        font-size: 2.4rem;
        color: #6e9aff;
    }

    .summary_title {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        font-size: 1.5rem;
        font-weight: 600;
        color: #d7e6ff;

        strong {
            font-size: 2.4rem;
            color: #6e9aff;
        }
    }

    .summary_desc {
        font-size: 1.1rem;
        color: #8b9bb4;
    }

    .champion_search {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 45%;
        min-width: 0;
        min-height: 44px;
        padding: 10px 12px;
        border: 1px solid #293d5c;
        border-radius: 8px;
        background: ${bgColors.card};
        font-size: 1.5rem;
        color: #6e9aff;

        &:focus-within { border-color: #6e9aff; }

        input {
            width: 100%;
            min-width: 0;
            padding: 0;
            border: none;
            outline: none;
            background: transparent;
            font: inherit;
            color: #d7e6ff;

            &::placeholder { color: #8b9bb4; }
        }
    }

    .list_header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 0 12px;
    }

    .list_title {
        margin: 0;
        padding-left: 10px;
        border-left: 4px solid #6e9aff;
        font-size: 1.6rem;
        font-weight: 600;
        letter-spacing: 1px;
        color: #6e9aff;
    }

    .list_sort {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        max-width: 100%;
        margin-left: auto;
        font-size: 1.1rem;
        color: #6e9aff;

        select {
            min-width: 0;
            max-width: 100%;
            min-height: 40px;
            padding: 6px 4px;
            border: 1px solid #293d5c;
            border-radius: 4px;
            background: ${bgColors.card};
            font: inherit;
            color: #b3c9ed;
            cursor: pointer;

            &:focus-visible { outline: 1px solid #6e9aff; outline-offset: 2px; }
        }
    }

    .champion_list {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
    }

    .champion_empty {
        padding: 48px 12px;
        text-align: center;
        font-size: 1.3rem;
        color: ${textColors.sub};
    }

    .champion_loading {
        position: relative;
        min-height: 280px;
    }

    ${media.tablet} {
        padding: 10px 10px 16px;
        border-radius: 8px;

        .champion_box { padding: 16px 12px; }
        .champion_list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .header_title { font-size: 2.4rem; }
        .champion_toolbar { gap: 12px; }
        .champion_search { font-size: 1.2rem; }
    }

    @media (max-width: 600px) {
        .champion_list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .champion_toolbar { flex-direction: column; align-items: stretch; }
        .champion_search { width: 100%; }
    }

    ${media.mobile} {
        .champion_box { padding: 12px 8px; }
        .box_header { padding-left: 14px; }
        .header_caption { font-size: 1rem; }
        .header_title { font-size: 2rem; }
        .header_desc { font-size: 1.1rem; }
        .champion_search input { font-size: 16px; }
        .champion_toolbar { flex-direction: column; align-items: stretch; }
        .champion_search { width: 100%; }
        .champion_list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .list_title { font-size: 1.3rem; }
        .list_sort { gap: 4px; font-size: 1rem; }
    }

    @media (max-width: 360px) {
        .champion_list { grid-template-columns: minmax(0, 1fr); }
    }
`;

export const ChampionCard = styled('div')`
    min-width: 0;
    border: 1px solid ${borderColors.default};
    border-radius: 6px;
    overflow: hidden;
    background: ${bgColors.card};

    .card_image {
        width: 100%;
        height: 112px;
        border-bottom: 1px solid ${borderColors.default};
        background-color: ${bgColors.sub};
        overflow: hidden;

        img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 20%;
            transform: scale(1.25);
            transform-origin: center 20%;
        }
    }

    .card_content {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
        padding: 10px;
    }

    .card_stats {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
    }

    .card_heading, .card_record {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
    }

    .card_heading {
        flex-direction: column;
        align-items: flex-start;
    }

    .champion_name {
        max-width: 100%;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: calc(1.4rem - 1px);
        font-weight: 600;
    }

    .play_count {
        flex-shrink: 0;
        font-size: inherit;
        color: #6e9aff;

        strong { margin-right: 2px; font-size: inherit; font-weight: 600; }
    }

    .card_record { flex-wrap: wrap; font-size: calc(1.1rem - 1px); }
    .record_summary {
        display: flex;
        min-width: 0;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 6px;
    }
    .win_loss { color: ${textColors.sub}; }
    .win_rate { margin-left: auto; font-weight: 600; }
    .rate_win { color: #6e9aff; }
    .rate_loss { color: ${textColors.fail}; }

    .card_player {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        padding-top: 10px;
        border-top: 1px solid ${borderColors.default};
    }

    .player_info {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        min-width: 0;
    }

    .player_label { font-size: calc(1rem - 1px); font-weight: 600; color: #6e9aff; }
    .player_name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: calc(1.2rem - 1px);
        font-weight: 600;
    }
    .player_count { flex-shrink: 0; font-size: calc(1.1rem - 1px); font-weight: 600; color: ${textColors.default}; }

    ${media.mobile} {
        .card_image { height: 120px; }
        .card_content { padding: 10px; }
    }
`;

export const ChampionWinningGraph = styled('div')<{$rate: number}>`
    width: 100%;
    height: 7px;
    margin-top: auto;
    border-radius: 12px;
    overflow: hidden;
    background: #364268;

    .rate_graph {
        width: ${({$rate}) => $rate}%;
        height: 100%;
        border-radius: inherit;
        background: #4c3fff;
    }
`;
