const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config({ quiet: true });

const app = express();

app.use(express.json());

// 🔹 supabase 연결
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.post("/brain", async (요청, 응답) => {
    const 년월 = new Date().toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" }); //"2025. 8. 26."
    const 요일 = new Date().toLocaleDateString("ko-KR", { weekday: "long", timeZone: "Asia/Seoul" }); //"화요일"
    const 시각 = new Date().toLocaleTimeString("ko-KR", { timeZone: "Asia/Seoul" }); //"오후 4:37:00"
    const 시 = Math.floor(new Date().getTime() / 3600000); // 478520,
    const 분 = Math.floor(new Date().getTime() / 60000); // 478520,
    const 초 = Math.floor(new Date().getTime() / 1000); // 478520,
    const ip =
        요청.headers["x-forwarded-for"]?.split(",")[0] ||
        요청.connection?.remoteAddress ||
        요청.socket?.remoteAddress ||
        요청.ip;

    const { 종류, 아이디, 비밀번호, 유저id } = 요청.body;

    // 🔹 회원가입
    if (종류 === "회원가입") {

        // 이미 존재하는지 확인
        const { data: 기존유저 } = await supabase
            .from("users")
            .select("*")
            .eq("스탯->>아이디", 아이디)
            .single();

        if (기존유저) {
            return 응답.json({ 성공: false, 메시지: "이미 존재하는 아이디입니다" });
        }

        const { error } = await supabase
            .from("users")
            .insert([{
                스탯:
                {
                    아이디,
                    닉네임: 아이디,
                    비밀번호,
                    생성년: 년월,
                    생성요일: 요일,
                    생성시각: 시각,
                    생성시: 시, // 478520,
                    생성분: 분, // 478520,
                    생성초: 초, // 478520,
                    접속년: 년월,
                    접속요일: 요일,
                    접속시각: 시각,
                    접속시: 시, // 478520,
                    접속분: 분, // 478520,
                    접속초: 초, // 478520,
                    생성ip: ip,
                    접속ip: ip,
                    주인장: ip === "::1" ? 1 : 0,

                }
            }]);

        if (error) {
            return 응답.json({ 성공: false, 메시지: error.message });
        }

        return 응답.json({ 성공: true, 메시지: "회원가입 성공" });
    }

    else if (종류 === "로그인") {

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("스탯->>아이디", 아이디)
            .eq("스탯->>비밀번호", 비밀번호)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false, 메시지: "아이디 또는 비밀번호 오류" });
        }

        if (유저.스탯.시간표 === undefined) {
            유저.스탯.시간표 = {
                1: {
                    2: {
                        월요일: [],
                        화요일: [],
                        수요일: [],
                        목요일: [],
                        금요일: [],
                        토요일: [],
                        일요일: [],

                    },

                },

                2: {
                    2: {
                        월요일: [],
                        화요일: [],
                        수요일: [],
                        목요일: [],
                        금요일: [],
                        토요일: [],
                        일요일: [],

                    },

                },

                3: {
                    2: {
                        월요일: [],
                        화요일: [],
                        수요일: [],
                        목요일: [],
                        금요일: [],
                        토요일: [],
                        일요일: [],

                    },

                },

            };
        }

        if (유저.스탯.선택시간표 === undefined) {
            유저.스탯.선택시간표 = 1;

        }

        유저.스탯.접속년 = 년월;
        유저.스탯.접속요일 = 요일;
        유저.스탯.접속시각 = 시각;
        유저.스탯.접속시 = 시;
        유저.스탯.접속분 = 분;
        유저.스탯.접속초 = 초;
        유저.스탯.접속ip = ip;

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저.id);

        if (업데이트에러) {
            return res.json({ 성공: false, 메시지: "실패" });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "프리셋변경") {

        const { 프리셋 } = 요청.body;

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false });
        }

        유저.스탯.선택시간표 = 프리셋;

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "시간표추가") {

        const { 시간, 요일, 값 } = 요청.body;

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false });
        }

        // 🔥 혹시 구조 없으면 생성
        if (!유저.스탯.시간표[유저.스탯.선택시간표][시간]) {
            유저.스탯.시간표[유저.스탯.선택시간표][시간] = {
                월요일: [],
                화요일: [],
                수요일: [],
                목요일: [],
                금요일: [],
                토요일: [],
                일요일: []
            };
        }

        // 🔥 서버에서 push
        유저.스탯.시간표[유저.스탯.선택시간표][시간][요일].push(값);

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "시간표삭제") {

        const { 시간, 요일, index } = 요청.body;

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false, 메시지: "유저 조회 실패" });
        }

        // 🔥 구조 안전 체크
        if (
            유저.스탯.시간표 &&
            유저.스탯.시간표[유저.스탯.선택시간표][시간] &&
            유저.스탯.시간표[유저.스탯.선택시간표][시간][요일] &&
            유저.스탯.시간표[유저.스탯.선택시간표][시간][요일][index] !== undefined
        ) {
            // 🔥 index 기반 삭제
            유저.스탯.시간표[유저.스탯.선택시간표][시간][요일].splice(index, 1);
        } else {
            return 응답.json({ 성공: false, 메시지: "삭제 대상 없음" });
        }

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false, 메시지: "DB 업데이트 실패" });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "시간행추가") {

        const { 기준시간, 방향 } = 요청.body; // 방향: "상" or "하"

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false });
        }

        const 기존시간들 = Object.keys(유저.스탯.시간표[유저.스탯.선택시간표])
            .map(Number)
            .sort((a, b) => a - b);

        const 기준 = Number(기준시간);

        let 새시간 = 방향 === "상" ? 기준 - 1 : 기준 + 1;

        if (기존시간들.includes(새시간)) {
            return 응답.json({ 성공: false, 메시지: "이미 시간이 존재합니다" });
        }

        유저.스탯.시간표[유저.스탯.선택시간표][새시간] = {
            월요일: [],
            화요일: [],
            수요일: [],
            목요일: [],
            금요일: [],
            토요일: [],
            일요일: []
        };

        const 재정렬 = {};
        Object.keys(유저.스탯.시간표[유저.스탯.선택시간표])
            .map(Number)
            .sort((a, b) => a - b)
            .forEach(t => {
                재정렬[t] = 유저.스탯.시간표[유저.스탯.선택시간표][t];
            });

        // ❗ 전체 덮어쓰기 금지
        유저.스탯.시간표[유저.스탯.선택시간표] = 재정렬;

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "시간행삭제") {

        const { 시간 } = 요청.body;

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false });
        }

        if (!유저.스탯.시간표[유저.스탯.선택시간표][시간]) {
            return 응답.json({ 성공: false, 메시지: "존재하지 않는 시간" });
        }

        delete 유저.스탯.시간표[유저.스탯.선택시간표][시간];

        const 재정렬 = {};
        Object.keys(유저.스탯.시간표[유저.스탯.선택시간표])
            .map(Number)
            .sort((a, b) => a - b)
            .forEach(t => {
                재정렬[t] = 유저.스탯.시간표[유저.스탯.선택시간표][t];
            });

        유저.스탯.시간표[유저.스탯.선택시간표] = 재정렬;

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false });
        }

        return 응답.json({ 성공: true, 유저 });
    }

    else if (종류 === "일정저장") {

        const { 일정 } = 요청.body;

        const { data: 유저, error } = await supabase
            .from("users")
            .select("*")
            .eq("id", 유저id)
            .single();

        if (error || !유저) {
            return 응답.json({ 성공: false });
        }

        유저.스탯.일정 = 일정;

        const { error: 업데이트에러 } = await supabase
            .from("users")
            .update({ 스탯: 유저.스탯 })
            .eq("id", 유저id);

        if (업데이트에러) {
            return 응답.json({ 성공: false });
        }

        return 응답.json({ 성공: true });
    }

    else if (종류 === "탈퇴") {

        const { error } = await supabase
            .from("users")
            .delete()
            .eq("id", 유저id);

        if (error) {
            return 응답.json({ 성공: false, 메시지: error.message });
        }

        return 응답.json({ 성공: true });
    }


    return 응답.json({ 성공: false, 메시지: "잘못된 요청" });

});



app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "client.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
});
