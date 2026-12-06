document.addEventListener("DOMContentLoaded", () => {
    const $ = (id) => document.getElementById(id);

    /* ---------- 옵션 (다음 생성부터 적용) ---------- */
    const options = { middleName: true, oddHair: true, oddEye: true };

    function bindChip(id, key) {
        const btn = $(id);
        if (!btn) return;
        btn.addEventListener("click", () => {
            options[key] = !options[key];
            btn.classList.toggle("active", options[key]);
        });
    }
    bindChip("toggleMiddleName", "middleName");
    bindChip("toggleOddHair", "oddHair");
    bindChip("toggleOddEye", "oddEye");

    /* ---------- 장르 선택 (다음 생성부터 적용) ---------- */
    const genreBtns = document.querySelectorAll("[data-genre]");
    const settingsLabel = document.querySelector("details.settings > summary");
    function setGenre(g) {
        genre = g;
        genreBtns.forEach((b) => b.classList.toggle("active", b.dataset.genre === g));
        if (settingsLabel) settingsLabel.textContent = g === "mix" ? "설정" : `설정 · ${GENRE_LABEL[g]}`;
    }
    genreBtns.forEach((b) =>
        b.addEventListener("click", () => {
            setGenre(b.dataset.genre);
            showToast(`장르: ${GENRE_LABEL[genre]} — 다음 생성부터 적용돼요.`);
        })
    );

    /* ---------- 장르 프리셋 ---------- */
    // 항목 풀에서 장르 키워드에 걸리는 것만 골라 뽑는다. (섞기 = 필터 없음)
    const GENRES = {
        daily: /카페|편의점|학교|학생|회사|출근|퇴근|통근|아르바이트|알바|요리|산책|독서|게임|커피|라면|공부|친구|동네|주말|빨래|청소|쇼핑|운동|여행|고양이|강아지|취업|택배|도시락|베이커리|빵|디저트|식당|마트|배달|사진|그림|음악|영화|드라마|웹툰|수다|낮잠|늦잠|봄|여름|가을|겨울|비 오는|햇볕|소풍|캠핑|낚시|등산|자전거|정원|화분|꽃|차 마시|사무|직장인|상점|가게|점원|선생|강사|디자이너|프로그래머|개발자|작가|요리사|바리스타|간호|농부|어부|목수|미용|배달원/,
        funny: /허세|엉뚱|덜렁|길치|먹보|잠꾸러기|개그|드립|오타쿠|뇌절|아재|철없|허당|소심|장난|코믹|덕후|엉터리|방귀|돌팔이|핑계|지각|게으|귀차니|중2|사차원|호들갑|오버|민망|어설픈|헛소리|말실수|수다쟁이|허풍|엄살|뻔뻔|자뻑|공주병|왕자병|아부|뒤끝|흑역사|이불킥|까먹|깜빡|넘어짐|부끄럼|낯가림|짠돌이|구두쇠|쓸데없|괴짜|괴상|웃음|농담|코스프레|유튜버|인플루언서|먹방|야식|민트초코|파인애플 피자|탄 토스트|엉망|허술|서툰|어색|투덜|삐짐|식탐|코골이|방구석|백수|집순이|집돌이|월요일|다이어트|치킨|떡볶이|쿨쿨|잠꼬대|간식|단 음식|이불|소심|겁쟁이|허기|배고/,
        fantasy:
            /마법|마녀|마도|드래곤|엘프|요정|검술|영주|마왕|주문|결계|룬|정령|연금술|성배|신관|성녀|유니콘|그리폰|불사조|예언|신탁|던전|길드|모험|용병|궁정|귀족|공작|백작|제국|왕국|왕족|왕실|왕자|공주|국왕|성기사|기사단|흑기사|기사도|사제|도적|궁수|음유시인|흑마법|백마법|소환|환수|구미호|켄타우로스|세이렌|히드라|크라켄|가고일|바실리스크|와이번|세계수|성간|우주|행성|함선|사이보그|안드로이드|연방|시간 여행|차원|이세계|전생|환생|천사|악마|신전|여신|영웅|용사|용왕|맨드레이크|벨라도나|인어|늑대인간|마력|룬 문자|마법진/,
        dark: /저주|죽음|죽은|피 묻|핏|혈흔|살해|복수|배신|암살|범죄|시체|무덤|묘지|묘비|악몽|어둠|고문|처형|학살|흑마|사신|악마|지옥|폐허|전쟁|상처|흉터|유령|귀신|괴담|공포|악령|소름|섬뜩|흉가|병동|혼령|그림자|속삭|괴물|빈집|거울|장례|유골|관 |해부|부검|납치|감금|실험|밀수|조직|암흑|한밤|심야|검은|까마귀|독초|독약|독살|맹독|칼날|단검|비수|총성|총격|총알|화약|사형|감옥|교도|수감|도주|실종|살인|테러|방화|폭력|폐건물|폐교|심령|퇴마|저승|망자|영혼/,
        serious:
            /전쟁|책임|속죄|죄책감|희생|신념|정의|의무|유산|가문|상실|트라우마|난민|망명|국가|혁명|저항|생존|맹세|유언|기억|잃|고아|사명|복수|배신|진실|명예|양심|도덕|윤리|재판|법정|변호|형사|수사|군인|장교|병사|참전|종군|특파원|의사|응급|구조|소방|호스피스|임종|애도|추모|순직|유족|이민|이주|가난|빈곤|노동|파업|철거|재난|사고|재건|유년기|어린 시절|부모|형제|이별|작별|약속|용서|화해|후회|눈물|고독|외로움|고립|침묵/
    };
    const GENRE_LABEL = {
        mix: "섞기",
        daily: "일상",
        funny: "유머",
        fantasy: "판타지",
        dark: "다크·공포",
        serious: "시리어스"
    };
    const GENRE_BIAS = 0.8; // 장르 프리셋일 때 해당 장르 풀에서 뽑을 확률
    let genre = "mix";

    // 장르 필터를 적용할 배열 (이름/성별/특수 나이는 제외)
    const GENRE_ARRAYS = new Set(
        Object.entries(characterData)
            .filter(([k, v]) => Array.isArray(v) && !["gender", "ageSpecial"].includes(k))
            .map(([, v]) => v)
    );
    const genreCache = new Map();
    function genrePool(array) {
        if (genre === "mix" || !GENRE_ARRAYS.has(array)) return array;
        let m = genreCache.get(array);
        if (!m) genreCache.set(array, (m = {}));
        if (!(genre in m)) {
            const f = array.filter((x) => GENRES[genre].test(x));
            m[genre] = f.length >= 20 ? f : null; // 걸리는 게 너무 적으면 전체 풀 사용 (같은 말만 반복되는 것 방지)
        }
        return m[genre] && Math.random() < GENRE_BIAS ? m[genre] : array;
    }

    /* ---------- 유틸 ---------- */
    function getRandomItem(array) {
        if (!array || array.length === 0) return "-";
        const pool = genrePool(array);
        return pool[Math.floor(Math.random() * pool.length)];
    }
    function getRandomItems(array, count, exclude = []) {
        const picked = [];
        let guard = 0;
        while (picked.length < count && guard++ < count * 40) {
            const pool = genrePool(array);
            const v = pool[Math.floor(Math.random() * pool.length)];
            if (!exclude.includes(v) && !picked.includes(v)) picked.push(v);
        }
        return picked;
    }
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) color += letters[Math.floor(Math.random() * 16)];
        return color;
    }
    function setVal(id, text) {
        const el = $(id);
        if (el) el.textContent = text;
    }
    function range(minId, maxId, defMin, defMax) {
        let a = parseInt($(minId)?.value) || defMin;
        let b = parseInt($(maxId)?.value) || defMax;
        if (a > b) [a, b] = [b, a];
        return Math.floor(Math.random() * (b - a + 1)) + a;
    }
    function colorSpan(hex) {
        const s = document.createElement("span");
        s.textContent = hex;
        s.style.color = hex;
        s.style.fontWeight = "600";
        return s;
    }
    function makeDot(bg) {
        const d = document.createElement("span");
        d.className = "dot";
        d.style.background = bg;
        return d;
    }

    let toastTimer;
    function showToast(msg) {
        const toast = $("toast");
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
    }

    /* ---------- 현재 값 상태 (이미지 저장 / 중복 방지용) ---------- */
    const state = {
        mainColor: "#000000",
        hair: { colors: [] },
        eye: { type: "single", colors: [] },
        likes: [],
        dislikes: []
    };

    /* ---------- 항목별 생성기 ---------- */
    const gens = {
        name() {
            const mainColor = getRandomColor();
            state.mainColor = mainColor;
            const dot = $("mainColorDot");
            const code = $("mainColorCode");
            if (dot) dot.style.backgroundColor = mainColor;
            if (code) {
                code.textContent = mainColor;
                code.style.color = mainColor;
                code.style.fontWeight = "600";
            }

            const selected = $("nameTypeSelect")?.value || "all";
            const type = selected === "all" ? getRandomItem(["korean", "japanese", "western"]) : selected;
            const data = characterData.names[type];
            let full = "";
            if (type === "western") {
                const first = getRandomItem(data.first);
                const last = getRandomItem(data.last);
                full = options.middleName ? `${first} ${getRandomItem(data.middle)} ${last}` : `${first} ${last}`;
            } else if (type === "korean") {
                full = `${getRandomItem(data.last)}${getRandomItem(data.first)}`;
            } else {
                full = `${getRandomItem(data.last)} ${getRandomItem(data.first)}`;
            }
            setVal("val-name", full);
        },

        gender() {
            setVal("val-gender", getRandomItem(characterData.gender));
        },
        age() {
            const special = Math.random() < 0.05 && characterData.ageSpecial;
            setVal(
                "val-age",
                special ? getRandomItem(characterData.ageSpecial) : `${range("ageMin", "ageMax", 15, 50)}세`
            );
        },
        birthday() {
            setVal("val-birthday", `${Math.floor(Math.random() * 12) + 1}월 ${Math.floor(Math.random() * 28) + 1}일`);
        },
        nationality() {
            setVal("val-nationality", getRandomItem(characterData.nationality));
        },
        height() {
            setVal("val-height", `${range("heightMin", "heightMax", 150, 195)}cm`);
        },
        bodyType() {
            setVal("val-bodyType", getRandomItem(characterData.bodyType));
        },
        job() {
            setVal("val-job", getRandomItem(characterData.job));
        },

        hair() {
            const sub = $("field-hairColor");
            if (sub) {
                sub.innerHTML = "";
                sub.style.alignItems = "center";
                sub.style.gap = "6px";
                const count = options.oddHair ? Math.floor(Math.random() * 2) + 1 : 1;
                const colors = [];
                const dots = document.createElement("span");
                dots.className = "dot-group";
                for (let i = 0; i < count; i++) {
                    const c = getRandomColor();
                    colors.push(c);
                    dots.appendChild(makeDot(c));
                }
                const text = document.createElement("span");
                text.id = "val-hairColorText";
                text.style.marginLeft = "5px";
                colors.forEach((hex, idx) => {
                    text.appendChild(colorSpan(hex));
                    if (idx < colors.length - 1) text.appendChild(document.createTextNode(" "));
                });
                sub.appendChild(dots);
                sub.appendChild(text);
                state.hair.colors = colors;
            }
            setVal("val-hairStyle", getRandomItem(characterData.hairStyle));
        },

        eye() {
            const dots = $("eyeColorDots");
            const val = $("val-eyeColor");
            if (dots && val) {
                dots.innerHTML = "";
                val.innerHTML = "";
                const parent = dots.parentElement;
                if (parent) {
                    parent.style.display = "inline-flex";
                    parent.style.alignItems = "center";
                    parent.style.gap = "6px";
                }
                dots.style.display = "inline-flex";
                dots.style.gap = "3px";
                dots.style.alignItems = "center";

                const r = options.oddEye ? Math.random() : 0;
                if (r > 0.65) {
                    const a = getRandomColor(),
                        b = getRandomColor();
                    dots.appendChild(makeDot(`linear-gradient(135deg, ${a} 50%, ${b} 50%)`));
                    val.append(colorSpan(a), " ", colorSpan(b), " (파이아이)");
                    state.eye = { type: "pie", colors: [a, b] };
                } else if (r > 0.3) {
                    const a = getRandomColor(),
                        b = getRandomColor();
                    dots.append(makeDot(a), makeDot(b));
                    val.append(colorSpan(a), " ", colorSpan(b), " (오드아이)");
                    state.eye = { type: "odd", colors: [a, b] };
                } else {
                    const a = getRandomColor();
                    dots.appendChild(makeDot(a));
                    val.appendChild(colorSpan(a));
                    state.eye = { type: "single", colors: [a] };
                }
            }
            setVal("val-eyeShape", getRandomItem(characterData.eyeShape));
        },

        personality() {
            setVal("val-personality", getRandomItems(characterData.personalityKeywords, 3).join(", "));
        },
        speechSet() {
            setVal(
                "val-speechSet",
                `${getRandomItem(characterData.speechHonorific)}, ${getRandomItem(characterData.speechTone)}`
            );
        },
        alignment() {
            setVal("val-alignment", getRandomItem(characterData.alignment));
        },
        values() {
            setVal("val-values", getRandomItem(characterData.values));
        },
        firstImpression() {
            setVal("val-firstImpression", getRandomItem(characterData.firstImpression));
        },
        wealth() {
            setVal("val-wealth", getRandomItem(characterData.wealth));
        },
        reputation() {
            setVal("val-reputation", getRandomItem(characterData.reputation));
        },
        hobby() {
            setVal("val-hobby", getRandomItems(characterData.hobby, 2).join(", "));
        },
        specialty() {
            setVal("val-specialty", getRandomItems(characterData.specialty, 2).join(", "));
        },
        scent() {
            setVal("val-scent", getRandomItem(characterData.scent));
        },

        // 선호 / 기피는 서로 겹치지 않게
        likes() {
            state.likes = getRandomItems(characterData.likesAndDislikes, 3, state.dislikes);
            setVal("val-likes", state.likes.join(", "));
        },
        dislikes() {
            state.dislikes = getRandomItems(characterData.likesAndDislikes, 3, state.likes);
            setVal("val-dislikes", state.dislikes.join(", "));
        },

        weakness() {
            setVal("val-weakness", getRandomItem(characterData.weakness));
        },
        habit() {
            setVal("val-habit", getRandomItem(characterData.habit));
        },
        fear() {
            setVal("val-fear", getRandomItem(characterData.fear));
        },
        symbolSet() {
            setVal(
                "val-symbolSet",
                `${getRandomItem(characterData.symbolAnimal)} / ${getRandomItem(characterData.symbolPlant)}`
            );
        },
        belongings() {
            setVal("val-belongings", getRandomItems(characterData.belongings, 3).join(", "));
        },
        secret() {
            setVal("val-secret", getRandomItem(characterData.secret));
        },
        family() {
            setVal("val-family", getRandomItem(characterData.family));
        },
        etc() {
            setVal("val-etc", getRandomItems(characterData.etc, 3).join("\n"));
        }
    };

    /* ---------- 고정(잠금) / 다시 뽑기 ---------- */
    const locked = new Set();
    const HOST = { name: "unit-name", hair: "hairBlock", eye: "eyeBlock" };
    const META_KEYS = ["gender", "age", "birthday", "nationality", "height", "bodyType", "job"];
    const unlockBtn = $("unlockBtn");

    function refreshUnlockBtn() {
        if (unlockBtn) unlockBtn.classList.toggle("is-hidden", locked.size === 0);
    }

    const ICON_REROLL = '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
    const ICON_LOCK =
        '<svg class="i-open" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>' +
        '<svg class="i-closed" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

    function makeBtn(cls, html, title) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "fx-btn " + cls;
        b.title = title;
        b.innerHTML = html;
        return b;
    }

    function setLocked(key, host, lockBtn, on) {
        if (on) locked.add(key);
        else locked.delete(key);
        host.classList.toggle("is-locked", on);
        lockBtn.classList.toggle("on", on);
        lockBtn.title = on ? "고정 해제" : "고정";
        refreshUnlockBtn();
    }

    const hostMap = {};
    Object.keys(gens).forEach((key) => {
        const host = $(HOST[key] || "field-" + key);
        if (!host) return;
        host.classList.add("fx-host");

        const box = document.createElement("span");
        box.className = "fx" + (META_KEYS.includes(key) ? " fx-below" : "");
        const reroll = makeBtn("fx-reroll", ICON_REROLL, "다시 뽑기");
        const lock = makeBtn("fx-lock", ICON_LOCK, "고정");

        reroll.addEventListener("click", (e) => {
            e.stopPropagation();
            gens[key]();
            history.updateCurrent();
        });
        lock.addEventListener("click", (e) => {
            e.stopPropagation();
            setLocked(key, host, lock, !locked.has(key));
        });

        box.append(reroll, lock);
        host.appendChild(box);
        hostMap[key] = { host, lock };
    });

    if (unlockBtn) {
        unlockBtn.addEventListener("click", () => {
            Object.keys(hostMap).forEach((key) => {
                if (locked.has(key)) setLocked(key, hostMap[key].host, hostMap[key].lock, false);
            });
        });
    }

    /* ---------- 히스토리 (최근 30개, 새로고침해도 유지) ---------- */
    const history = (() => {
        const MAX = 30,
            KEY = "cp_history_v1";
        const panel = $("historyList");
        const detailsEl = document.querySelector("details.history");
        let entries = [];
        let cur = -1; // 지금 화면에 보이는 기록의 인덱스 (0 = 가장 최근)

        try {
            const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
            if (Array.isArray(saved)) entries = saved.slice(0, MAX);
        } catch (e) {}

        const persist = () => {
            try {
                localStorage.setItem(KEY, JSON.stringify(entries));
            } catch (e) {}
        };

        function snapshot() {
            const text = {};
            document.querySelectorAll('[id^="val-"]').forEach((el) => {
                if (el.closest("#field-hairColor") || el.id === "val-eyeColor") return;
                text[el.id] = el.textContent;
            });
            return {
                text,
                hairHtml: $("field-hairColor")?.innerHTML || "",
                eyeDotsHtml: $("eyeColorDots")?.innerHTML || "",
                eyeHtml: $("val-eyeColor")?.innerHTML || "",
                main: state.mainColor,
                state: JSON.parse(JSON.stringify(state))
            };
        }

        function restore(snap) {
            Object.entries(snap.text).forEach(([id, t]) => setVal(id, t));
            const hair = $("field-hairColor");
            if (hair) hair.innerHTML = snap.hairHtml;
            const dots = $("eyeColorDots");
            if (dots) dots.innerHTML = snap.eyeDotsHtml;
            const eye = $("val-eyeColor");
            if (eye) eye.innerHTML = snap.eyeHtml;
            const dot = $("mainColorDot");
            if (dot) dot.style.backgroundColor = snap.main;
            const code = $("mainColorCode");
            if (code) {
                code.textContent = snap.main;
                code.style.color = snap.main;
                code.style.fontWeight = "600";
            }
            Object.assign(state, JSON.parse(JSON.stringify(snap.state)));
        }

        function render() {
            if (!panel) return;
            panel.innerHTML = "";
            if (!entries.length) {
                const p = document.createElement("p");
                p.className = "hist-empty";
                p.textContent = "아직 기록이 없어요.";
                panel.appendChild(p);
                return;
            }
            entries.forEach((en, i) => {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "hist-item" + (i === cur ? " on" : "");
                const d = document.createElement("span");
                d.className = "dot";
                d.style.background = en.main;
                const name = document.createElement("span");
                name.className = "hist-name";
                name.textContent = en.text["val-name"] || "-";
                const sub = document.createElement("span");
                sub.className = "hist-sub";
                sub.textContent = [en.text["val-job"], en.text["val-age"]].filter(Boolean).join(" · ");
                b.append(d, name, sub);
                b.addEventListener("click", () => go(i));
                panel.appendChild(b);
            });
        }

        function go(i) {
            if (i < 0 || i >= entries.length) return;
            cur = i;
            restore(entries[i]);
            render();
            if (detailsEl) detailsEl.open = false;
        }

        return {
            push() {
                entries.unshift(snapshot());
                if (entries.length > MAX) entries.length = MAX;
                cur = 0;
                persist();
                render();
            },
            updateCurrent() {
                if (cur < 0) return;
                entries[cur] = snapshot();
                persist();
                render();
            },
            undo() {
                if (cur + 1 < entries.length) {
                    go(cur + 1);
                    showToast("이전 프로필로 돌아갔어요.");
                } else showToast("더 이전 기록이 없어요.");
            },
            redo() {
                if (cur > 0) {
                    go(cur - 1);
                    showToast("다음 프로필로 이동했어요.");
                } else showToast("가장 최근 프로필이에요.");
            },
            clear() {
                entries = cur >= 0 && entries[cur] ? [entries[cur]] : [];
                cur = entries.length ? 0 : -1;
                persist();
                render();
            },
            render
        };
    })();

    $("historyClear")?.addEventListener("click", () => history.clear());

    function generateProfile() {
        Object.keys(gens).forEach((key) => {
            if (!locked.has(key)) gens[key]();
        });
        history.push();
    }

    // 단축키: Ctrl/⌘+Z 이전 프로필, Ctrl/⌘+Shift+Z (또는 Ctrl+Y) 다음 프로필
    document.addEventListener("keydown", (e) => {
        if (!(e.ctrlKey || e.metaKey)) return;
        const t = e.target;
        if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
        const k = e.key.toLowerCase();
        if (k === "z" && !e.shiftKey) {
            e.preventDefault();
            history.undo();
        } else if ((k === "z" && e.shiftKey) || k === "y") {
            e.preventDefault();
            history.redo();
        }
    });

    // 패널 하나만 열려 있게 + 바깥 클릭 시 닫기
    const panels = document.querySelectorAll("details.settings, details.history");
    panels.forEach((p) =>
        p.addEventListener("toggle", () => {
            if (p.open)
                panels.forEach((o) => {
                    if (o !== p) o.open = false;
                });
        })
    );
    document.addEventListener("click", (e) => {
        panels.forEach((p) => {
            if (p.open && !p.contains(e.target)) p.open = false;
        });
    });

    /* ---------- 표시 항목 on/off ---------- */
    const fieldTags = document.querySelectorAll(".field-tag");
    fieldTags.forEach((tag) => {
        tag.addEventListener("click", () => {
            tag.classList.toggle("active");
            const targetEl = $(tag.getAttribute("data-target"));
            if (targetEl) targetEl.classList.toggle("is-hidden", !tag.classList.contains("active"));
            updateBlocksVisibility();
        });
    });

    const toggleAllBtn = $("toggleAllBtn");
    if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
            const allActive = Array.from(fieldTags).every((t) => t.classList.contains("active"));
            fieldTags.forEach((tag) => {
                const targetEl = $(tag.getAttribute("data-target"));
                tag.classList.toggle("active", !allActive);
                if (targetEl) targetEl.classList.toggle("is-hidden", allActive);
            });
            updateBlocksVisibility();
        });
    }

    function updateBlocksVisibility() {
        const hidden = (id) => {
            const el = $(id);
            return el ? el.classList.contains("is-hidden") : true;
        };
        const pair = (blockId, aId, bId, dividerId) => {
            const block = $(blockId);
            const aH = hidden(aId),
                bH = hidden(bId);
            if (!block) return;
            if (aH && bH) {
                block.classList.add("is-hidden");
            } else {
                block.classList.remove("is-hidden");
                $(dividerId)?.classList.toggle("is-hidden", aH || bH);
            }
        };
        pair("hairBlock", "field-hairColor", "field-hairStyle", "hairDivider");
        pair("eyeBlock", "field-eyeColor", "field-eyeShape", "eyeDivider");

        const row = $("appearanceRow");
        if (row) row.classList.toggle("is-hidden", hidden("hairBlock") && hidden("eyeBlock"));
    }

    /* ---------- 텍스트 복사 ---------- */
    const copyBtn = $("copyBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => {
            let t = "";
            t += `대표 색상: ${$("mainColorCode")?.textContent || ""}\n`;
            t += `이름: ${$("val-name")?.textContent || ""}\n\n`;

            const labels = {
                "field-birthday": "생일",
                "field-gender": "성별",
                "field-age": "나이",
                "field-nationality": "국적",
                "field-height": "신장",
                "field-bodyType": "체형",
                "field-job": "직업"
            };
            document.querySelectorAll(".basic-meta-bar .meta-unit").forEach((unit) => {
                if (unit.classList.contains("is-hidden")) return;
                t += `${labels[unit.id] || ""}: ${unit.querySelector(".val")?.textContent || ""}\n`;
            });
            t += "\n";

            const isHidden = (id) => {
                const el = $(id);
                return el ? el.classList.contains("is-hidden") : true;
            };
            const hcH = isHidden("field-hairColor"),
                hsH = isHidden("field-hairStyle");
            if (!hcH || !hsH) {
                t += "헤어: ";
                if (!hcH) t += $("val-hairColorText")?.textContent || "";
                if (!hcH && !hsH) t += " ";
                if (!hsH) t += $("val-hairStyle")?.textContent || "";
                t += "\n";
            }
            const ecH = isHidden("field-eyeColor"),
                esH = isHidden("field-eyeShape");
            if (!ecH || !esH) {
                t += "눈동자: ";
                if (!ecH) t += $("val-eyeColor")?.textContent || "";
                if (!ecH && !esH) t += " ";
                if (!esH) t += $("val-eyeShape")?.textContent || "";
                t += "\n";
            }
            if (!isHidden("field-personality")) t += `성격 키워드: ${$("val-personality")?.textContent || ""}\n`;
            t += "\n";

            document.querySelectorAll(".details-grid-2col .detail-item").forEach((item) => {
                if (item.classList.contains("is-hidden")) return;
                t += `${item.querySelector(".lbl")?.textContent || ""}: ${item.querySelector(".val")?.textContent || ""}\n`;
            });
            if (!isHidden("field-etc")) t += `\n특이사항:\n${$("val-etc")?.textContent || ""}\n`;

            navigator.clipboard.writeText(t.trim()).then(() => showToast("프로필이 클립보드에 복사되었습니다."));
        });
    }

    /* ---------- 이미지(PNG) 저장 ---------- */
    async function exportPng() {
        try {
            await Promise.all([
                document.fonts.load('700 40px "Noto Serif KR"'),
                document.fonts.load('600 20px "Noto Serif KR"'),
                document.fonts.load('400 15px "Pretendard"'),
                document.fonts.load('600 15px "Pretendard"')
            ]);
        } catch (e) {}

        const vis = (id) => {
            const el = $(id);
            return !!el && !el.classList.contains("is-hidden");
        };
        const SANS = '"Pretendard", -apple-system, system-ui, sans-serif';
        const SERIF = '"Noto Serif KR", serif';
        const MONO = "ui-monospace, Menlo, Consolas, monospace";
        const INK = "#111113",
            INK2 = "#52525b",
            GRAY = "#a1a1aa",
            LINE = "#e4e4e7";
        const S = 2,
            W = 1200,
            P = 64;

        const mc = document.createElement("canvas").getContext("2d");
        const f = (w, s, fam) => `${w} ${s}px ${fam}`;

        function wrap(text, font, maxW) {
            mc.font = font;
            const out = [];
            String(text)
                .split("\n")
                .forEach((para) => {
                    let line = "";
                    para.split(" ").forEach((word) => {
                        const test = line ? line + " " + word : word;
                        if (mc.measureText(test).width <= maxW) {
                            line = test;
                            return;
                        }
                        if (line) out.push(line);
                        let w = word;
                        while (mc.measureText(w).width > maxW && w.length > 1) {
                            let i = w.length;
                            while (i > 1 && mc.measureText(w.slice(0, i)).width > maxW) i--;
                            out.push(w.slice(0, i));
                            w = w.slice(i);
                        }
                        line = w;
                    });
                    out.push(line);
                });
            return out;
        }

        const ops = [];
        const text = (str, x, y, font, color, ls) =>
            ops.push((c) => {
                c.font = font;
                c.fillStyle = color;
                c.textBaseline = "alphabetic";
                c.textAlign = "left";
                if ("letterSpacing" in c) c.letterSpacing = ls || "0px";
                c.fillText(str, x, y);
            });
        const rect = (x, y, w, h, color) =>
            ops.push((c) => {
                c.fillStyle = color;
                c.fillRect(x, y, w, h);
            });
        const dot = (x, y, r, fill) =>
            ops.push((c) => {
                c.beginPath();
                c.arc(x, y, r, 0, Math.PI * 2);
                c.fillStyle = fill;
                c.fill();
                c.lineWidth = 1;
                c.strokeStyle = "rgba(0,0,0,0.12)";
                c.stroke();
            });
        const pieDot = (x, y, r, a, b) =>
            ops.push((c) => {
                c.beginPath();
                c.arc(x, y, r, Math.PI * 0.75, Math.PI * 1.75);
                c.fillStyle = a;
                c.fill();
                c.beginPath();
                c.arc(x, y, r, Math.PI * 1.75, Math.PI * 0.75);
                c.fillStyle = b;
                c.fill();
            });
        const measure = (str, font) => {
            mc.font = font;
            return mc.measureText(str).width;
        };

        const LX = P,
            LW = 320,
            RX = P + LW + 56,
            RW = W - P - RX;
        let y = P;

        text("CHARACTER PROFILE", P, y + 10, f(700, 11, SANS), GRAY, "3px");
        y += 30;
        rect(P, y, W - P * 2, 1.5, INK);
        y += 38;

        /* ----- 좌측 ----- */
        let ly = y;
        dot(LX + 5, ly + 6, 5, state.mainColor);
        text(state.mainColor, LX + 18, ly + 11, f(600, 13, MONO), INK);
        ly += 34;

        const nameLines = wrap($("val-name").textContent, f(700, 42, SERIF), LW);
        nameLines.forEach((ln, i) => text(ln, LX, ly + 38 + i * 52, f(700, 42, SERIF), INK));
        ly += nameLines.length * 52 + 8;

        // 기본 정보 흐름 배치
        const metaIds = ["gender", "age", "birthday", "nationality", "height", "bodyType", "job"];
        const metaFont = f(400, 14, SANS);
        let mx = LX,
            my = ly + 18;
        metaIds
            .filter((k) => vis("field-" + k))
            .forEach((k) => {
                const v = $("val-" + k).textContent;
                const w = measure(v, metaFont);
                if (mx > LX && mx + w > LX + LW) {
                    mx = LX;
                    my += 24;
                }
                text(v, mx, my, metaFont, INK2);
                mx += w + 14;
            });
        ly = my + 26;

        // 외양
        const appearance = [];
        const hairParts = [];
        if (vis("field-hairColor")) hairParts.push("color");
        if (vis("field-hairStyle")) hairParts.push("style");
        if (vis("hairBlock") && hairParts.length) appearance.push({ label: "헤어", kind: "hair", parts: hairParts });
        const eyeParts = [];
        if (vis("field-eyeColor")) eyeParts.push("color");
        if (vis("field-eyeShape")) eyeParts.push("style");
        if (vis("eyeBlock") && eyeParts.length) appearance.push({ label: "눈동자", kind: "eye", parts: eyeParts });

        if (appearance.length) {
            rect(LX, ly, LW, 1, LINE);
            ly += 20;
            appearance.forEach((blk) => {
                text(blk.label, LX, ly + 10, f(500, 11, SANS), GRAY);
                ly += 28;
                if (blk.parts.includes("color")) {
                    let colors,
                        suffix = "",
                        pie = false;
                    if (blk.kind === "hair") {
                        colors = state.hair.colors;
                    } else {
                        colors = state.eye.colors;
                        pie = state.eye.type === "pie";
                        suffix =
                            state.eye.type === "pie" ? " (파이아이)" : state.eye.type === "odd" ? " (오드아이)" : "";
                    }
                    let cx = LX;
                    if (pie) {
                        pieDot(cx + 5, ly - 4, 5, colors[0], colors[1]);
                        cx += 14;
                    } else {
                        colors.forEach((c) => {
                            dot(cx + 5, ly - 4, 5, c);
                            cx += 14;
                        });
                    }
                    text(colors.join(" ") + suffix, cx + 4, ly, f(600, 13, MONO), INK);
                    ly += 24;
                }
                if (blk.parts.includes("style")) {
                    const v = $(blk.kind === "hair" ? "val-hairStyle" : "val-eyeShape").textContent;
                    wrap(v, f(400, 15, SANS), LW).forEach((ln) => {
                        text(ln, LX, ly, f(400, 15, SANS), INK);
                        ly += 22;
                    });
                }
                ly += 10;
            });
            rect(LX, ly, LW, 1, LINE);
            ly += 22;
        }

        if (vis("field-personality")) {
            text("성격 키워드", LX, ly + 10, f(500, 11, SANS), GRAY);
            ly += 34;
            wrap($("val-personality").textContent, f(600, 20, SERIF), LW).forEach((ln) => {
                text(ln, LX, ly, f(600, 20, SERIF), INK);
                ly += 30;
            });
        }

        /* ----- 우측 ----- */
        let ry = y;
        const items = Array.from(document.querySelectorAll(".details-grid-2col .detail-item"))
            .filter((el) => !el.classList.contains("is-hidden"))
            .map((el) => ({
                label: el.querySelector(".lbl").textContent,
                lines: null,
                value: el.querySelector(".val").textContent
            }));
        const gap = 32;
        const colW = (RW - gap * 2) / 3;
        items.forEach((it) => (it.lines = wrap(it.value, f(400, 15, SANS), colW)));
        for (let i = 0; i < items.length; i += 3) {
            const row = items.slice(i, i + 3);
            row.forEach((it, c) => {
                const x = RX + c * (colW + gap);
                rect(x, ry, colW, 1, LINE);
                text(it.label, x, ry + 24, f(500, 11, SANS), GRAY);
                it.lines.forEach((ln, k) => text(ln, x, ry + 48 + k * 22, f(400, 15, SANS), INK));
            });
            const n = Math.max(...row.map((it) => it.lines.length));
            ry += 48 + (n - 1) * 22 + 30;
        }

        if (vis("field-etc")) {
            ry += 6;
            rect(RX, ry, RW, 1.5, INK);
            text("특이사항", RX, ry + 28, f(500, 11, SANS), GRAY);
            const lines = wrap($("val-etc").textContent, f(400, 14, SANS), RW);
            lines.forEach((ln, k) => text(ln, RX, ry + 54 + k * 22, f(400, 14, SANS), INK2));
            ry += 54 + (lines.length - 1) * 22 + 14;
        }

        const H = Math.ceil(Math.max(ly, ry) + P);
        const canvas = document.createElement("canvas");
        canvas.width = W * S;
        canvas.height = H * S;
        const ctx = canvas.getContext("2d");
        ctx.scale(S, S);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, W, H);
        ops.forEach((op) => op(ctx));

        canvas.toBlob((blob) => {
            if (!blob) return showToast("이미지 저장에 실패했어요.");
            const name = ($("val-name").textContent || "character").replace(/[\\/:*?"<>|]/g, "").trim() || "character";
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `${name}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            showToast("이미지로 저장했어요.");
        }, "image/png");
    }
    $("imageBtn")?.addEventListener("click", exportPng);

    /* ---------- 시작 ---------- */
    $("generateBtn")?.addEventListener("click", generateProfile);
    generateProfile();
});
