'use client';

import * as Style from "./match_champion.style";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHelmetSafety, faMagnifyingGlass, faArrowDownWideShort } from "@fortawesome/free-solid-svg-icons";

import useSupabaseBrowser from "../supabase-browser";
import { useQuery } from "@supabase-cache-helpers/postgrest-react-query";
import { getLcgMatchEtcQuery } from "../queries/getLcgMatchEtcQuery";
import { getChampionPlayListQuery } from "../queries/getLcgMatchInfoQuery";
import LoadingSpinner from "../component/loading_spinner";

type ChampionListData = {
    lcg_champion_id: number;
    lcg_champion_name: string;
    tot_cnt: number; 
    win_cnt: number; 
    fail_cnt: number; 
    lcg_champion_name_ko: string;
    lcg_summoner_nickname: string; 
    lcg_puuid: string; 
    max_play_cnt: number;
    win_rate: number;
};

type ChampionSort = 'play_desc' | 'play_asc' | 'rate_desc' | 'rate_asc';

const normalizeChampionName = (name: string) => name.replace(/\s/g, '').toLowerCase();

const MatchChampion = () => {
    const supabase = useSupabaseBrowser();
    
    let imageMainUrl:string = "";
    let imageExtension:string = "";
    
    const [championSearch, setChampionSearch] = useState<string>("");
    const [championSort, setChampionSort] = useState<ChampionSort>('play_desc');

    const { data: lcgMatchEtc, isLoading: isImageSettingsLoading } = useQuery(getLcgMatchEtcQuery(supabase), {});
    
    if(!!lcgMatchEtc && lcgMatchEtc.length > 0) {
        imageMainUrl = lcgMatchEtc[0].lcg_main_image;
        imageExtension = lcgMatchEtc[0].lcg_image_extension;
    }

    // 통계 조회는 이미지 설정에 의존하지 않으므로 병렬로 요청합니다.
    const { data: lcgChampionPlayList, isLoading, error } = useQuery(getChampionPlayListQuery(supabase), {});
    const isListLoading = isLoading || isImageSettingsLoading;

    const championList = useMemo<ChampionListData[]>(() => (
        (lcgChampionPlayList ?? []).map((item) => ({
            ...item,
            win_rate: item.tot_cnt > 0 ? item.win_cnt / item.tot_cnt * 100 : 0,
        }))
    ), [lcgChampionPlayList]);

    const visibleChampions = useMemo(() => {
        const search = normalizeChampionName(championSearch);
        const filtered = championList.filter((champion) =>
            normalizeChampionName(champion.lcg_champion_name_ko).includes(search) ||
            normalizeChampionName(champion.lcg_champion_name).includes(search)
        );
        const ascending = championSort.endsWith('_asc');
        const sortByRate = championSort.startsWith('rate_');

        return filtered.sort((a, b) => {
            const difference = sortByRate ? a.win_rate - b.win_rate : a.tot_cnt - b.tot_cnt;
            return (ascending ? difference : -difference) || a.lcg_champion_id - b.lcg_champion_id;
        });
    }, [championList, championSearch, championSort]);

    return (
        <Style.MatchChampion className="match_champion_view">
            <div className="champion_box">
                <div className="box_header">
                    <h2 className="header_title">챔피언 전적</h2>
                    <p className="header_desc">우리의 내전에서 사용된 챔피언을 확인해 보세요.</p>
                </div>

                <div className="champion_toolbar">
                    <div className="champion_summary">
                        <div className="summary_icon" aria-hidden="true">
                            <FontAwesomeIcon icon={faHelmetSafety} />
                        </div>
                        <div className="summary_info">
                            <div className="summary_title">전체 챔피언 <strong>{championList.length}</strong></div>
                            <div className="summary_desc">플레이 기록이 있는 챔피언</div>
                        </div>
                    </div>
                    <label className="champion_search">
                        <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
                        <input
                            type="search"
                            aria-label="챔피언 검색"
                            placeholder="챔피언 검색..."
                            value={championSearch}
                            onChange={(event) => setChampionSearch(event.target.value)}
                        />
                    </label>
                </div>

                <div className="list_header">
                    <h3 className="list_title">CHAMPIONS</h3>
                    <label className="list_sort">
                        <FontAwesomeIcon icon={faArrowDownWideShort} aria-hidden="true" />
                        <select
                            aria-label="챔피언 정렬"
                            value={championSort}
                            onChange={(event) => setChampionSort(event.target.value as ChampionSort)}
                        >
                            <option value="play_desc">플레이 횟수 높은순</option>
                            <option value="play_asc">플레이 횟수 낮은순</option>
                            <option value="rate_desc">승률 높은순</option>
                            <option value="rate_asc">승률 낮은순</option>
                        </select>
                    </label>
                </div>

                {isListLoading ? (
                    <div className="champion_loading" role="status" aria-label="챔피언 전적을 불러오는 중" aria-busy="true">
                        <LoadingSpinner />
                    </div>
                ) : (
                <>
                <div className="champion_list">
                    {visibleChampions.map((champion) => {
                        const playCount = champion.tot_cnt;
                        const winRate = playCount > 0 ? champion.win_rate : 0;

                        return (
                            <Style.ChampionCard key={champion.lcg_champion_id}>
                                <div className="card_image" aria-hidden="true">
                                    {imageMainUrl && (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={imageMainUrl + "centered/" + champion.lcg_champion_name + "_0" + imageExtension}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    )}
                                </div>
                                <div className="card_content">
                                    <div className="card_stats">
                                        <div className="card_heading">
                                            <h4 className="champion_name">{champion.lcg_champion_name_ko}</h4>
                                        </div>
                                        <div className="card_record">
                                            <div className="record_summary">
                                                <div className="play_count"><strong>{playCount}</strong>회</div>
                                                <div className="win_loss">{champion.win_cnt}승 {champion.fail_cnt}패</div>
                                            </div>
                                            <div className={`win_rate ${winRate >= 50 ? 'rate_win' : 'rate_loss'}`}>
                                                {winRate.toFixed(1)}%
                                            </div>
                                        </div>
                                        <Style.ChampionWinningGraph $rate={winRate} aria-label={`승률 ${winRate.toFixed(1)}%`}>
                                            <div className="rate_graph" />
                                        </Style.ChampionWinningGraph>
                                    </div>
                                    <div className="card_player">
                                        <div className="player_label">최다 플레이어</div>
                                        <div className="player_info">
                                            <div className="player_name" title={champion.lcg_summoner_nickname}>{champion.lcg_summoner_nickname}</div>
                                            <div className="player_count">{champion.max_play_cnt}회</div>
                                        </div>
                                    </div>
                                </div>
                            </Style.ChampionCard>
                        );
                    })}
                </div>
                {error ? (
                    <div className="champion_empty" role="alert">챔피언 전적을 불러오지 못했습니다.</div>
                ) : visibleChampions.length === 0 && (
                    <div className="champion_empty" role="status">
                        {championList.length === 0 ? '플레이 기록이 있는 챔피언이 없습니다.' : '검색된 챔피언이 없습니다.'}
                    </div>
                )}
                </>
                )}
            </div>
        </Style.MatchChampion>
    );
};

export default MatchChampion;
