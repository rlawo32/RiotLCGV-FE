'use client'

import * as Style from "./main_header.style";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faShuffle as icon_shuffle, faGamepad as icon_latest, faUsers as icon_player,
    faScroll as icon_history, faTrophy as icon_ranking, faClipboardList as icon_patch
} from "@fortawesome/free-solid-svg-icons";

const championNewStart = Date.parse('2026-12-01T00:00:00+09:00');
const championNewEnd = Date.parse('2027-01-01T00:00:00+09:00');

const MainHeader = (props : {selectView:number, changeView:(view: number) => void}) => {
    const [showChampionNew, setShowChampionNew] = useState(false);

    useEffect(() => {
        let timer: number | undefined;
        const updateBadge = () => {
            const now = Date.now();
            setShowChampionNew(now >= championNewStart && now < championNewEnd);

            if (now < championNewEnd) {
                const nextChange = now < championNewStart ? championNewStart : championNewEnd;
                // 브라우저 타이머의 최대 지연 시간을 넘지 않도록 나눠 예약합니다.
                timer = window.setTimeout(updateBadge, Math.min(nextChange - now, 2_147_483_647));
            }
        };

        updateBadge();
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <Style.MainHeader>
            <div className="header_glow" />
            <div className="header_container" role="navigation" aria-label="메인 메뉴">
                <Style.HeaderItem type="button" aria-current={props.selectView === 0 ? 'page' : undefined} $selected={props.selectView === 0} onClick={() => props.changeView(0)}>
                    <FontAwesomeIcon icon={icon_latest} className="btn_icon"/>
                    최근 게임
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 1 ? 'page' : undefined} $selected={props.selectView === 1} onClick={() => props.changeView(1)}>
                    <FontAwesomeIcon icon={icon_history} className="btn_icon"/>
                    내전 전적
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 2 ? 'page' : undefined} $selected={props.selectView === 2} onClick={() => props.changeView(2)}>
                    <FontAwesomeIcon icon={icon_ranking} className="btn_icon"/>
                    랭킹
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 3 ? 'page' : undefined} $selected={props.selectView === 3} onClick={() => props.changeView(3)}>
                    <FontAwesomeIcon icon={icon_player} className="btn_icon"/>
                    플레이어
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 4 ? 'page' : undefined} $selected={props.selectView === 4} onClick={() => props.changeView(4)}>
                    <FontAwesomeIcon icon={icon_player} className="btn_icon"/>
                    챔피언
                    {showChampionNew && <span className="new_badge" aria-label="새 메뉴">NEW</span>}
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 5 ? 'page' : undefined} $selected={props.selectView === 5} onClick={() => props.changeView(5)}>
                    <FontAwesomeIcon icon={icon_patch} className="btn_icon"/>
                    패치 노트
                </Style.HeaderItem>
                <Style.HeaderItem type="button" aria-current={props.selectView === 6 ? 'page' : undefined} $selected={props.selectView === 6} onClick={() => props.changeView(6)}>
                    <FontAwesomeIcon icon={icon_shuffle} className="btn_icon"/>
                    팀 섞기
                </Style.HeaderItem>
            </div>
        </Style.MainHeader>
    )
}

export default MainHeader;
