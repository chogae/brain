



삼항연산
조건 ? 참일때값 : 거짓일때값


// 한명조회
const { data, error } = await supabase
    .from("가글")
    .select("*")
    .eq("id", 가글.id)
    .maybeSingle();

if (!data) {
    return res.json({ 성공: false, 오류: "실패" });
}

data.스탯.전투력 = 0;


const { error } = await supabase
    .from("가글")
    .update({ 스탯: data.스탯 })
    .eq("id", 가글.id);

if (error) {
    return res.json({ 성공: false, 오류: "실패" });
}


//인덱스찾기
//인덱스 안걸리면 -1 셋팅
const 내순위 = 미러전전체.findIndex(
    u => u?.스탯?.아이디 === 가글.스탯.아이디
);

//배열기술
const 현재직업ID = 가글.스탯.전직.findIndex(v => v > 0);
const 현재전직차수 = 가글.스탯.전직[현재직업ID] ?? 0;
const 전직합계 = 가글.스탯.전직.reduce((합, v) => 합 + v, 0);
//배열초기화
가글.스탯.전직.fill(0);


유물공보너스.innerHTML = `공격력보너스<br>+${Object.entries(유저.스탯.유물).reduce((합, [등급, 값]) => 합 + ((값[0] || 0) * 삼배수[등급]), 0)}%`;
.reduce((합, 등급) => ..., 0)
//합계
const 합계 = Object.values(가글.스탯.유물)
    .reduce((합, a) => 합 + (a[0] || 0), 0);

const { data: 가글 } = await supabase
    .from("가글")
    .select("*")
    .eq("스탯->>아이디", "제이다이트")
    .maybeSingle();

if (!가글) {
    return res.json({ 성공: false, 오류: "실패" });
}

const 새비번해시 = await bcrypt.hash("ㅈㄷ", 10);
가글.스탯.비번 = 새비번해시;

const { error } = await supabase
    .from("가글")
    .update({ 스탯: 가글.스탯 })
    .eq("스탯->>아이디", "제이다이트");

if (error) {
    return res.json({ 성공: false, 오류: "업데이트 실패" });
}


| 기능 | 단축키(Windows) |
| ------------- | ----------------- |
| 한 줄 주석`//` | `Ctrl + /` |
| 블록 주석`/* */` | `Shift + Alt + A` |
    블럭바꾸기 블럭 후 ctrl h alt l
정렬 shift alt f

//전체조회 인덱스
let { data: 미러전전체 } = await supabase
    .from("가글")
    .select("*")

if (!미러전전체) {
    return res.json({ 성공: false, 오류: "실패" });
}

미러전전체 = 미러전전체
    .filter(v => v.스탯?.미러전?.[어제()] > 0)
    .sort((a, b) =>
        (b.스탯?.미러전?.[어제()] ?? 0) -
        (a.스탯?.미러전?.[어제()] ?? 0)
    );

const 내순위 = 미러전전체.findIndex(
    u => u?.스탯?.아이디 === 가글.스탯.아이디
);






// 수천개중에서 특정값들에 코딩할때
const 처리맵 = {
    "무기": () => {
        console.log("처리1 실행");
    },
    2: () => {
        console.log("처리2 실행");
    },
    3: () => {
        console.log("처리3 실행");
    },
    11: () => {

    },
};

처리맵[obj[key]]?.();









// 삽입
const { error } = await supabase
    .from("가글일어난일")
    .insert({
        스탯: `${가글.스탯.닉네임}(이)가 [${등급[몬스터.스탯.번호].이름}]유물 ${유물모음[몬스터.스탯.번호].이름} 드랍!`
    });

if (error) {
    return res.json({ 성공: false, 오류: "실패" });
}










// 다중삽입
const { data, error } = await supabase
    .from("가글")
    .insert([
        {
            스탯: {
                주인장: 주인장,
            }
        }
    ])
    .select("id")
    .single();

if (error) {
    return res.json({ 성공: false, 오류: "실패" });
}










//세가지중 하나일 때 
if ([11, 33, 66].includes(몬스터.스탯.번호)) {
    const { error } = await supabase
        .from("가글일어난일")
        .insert({
            스탯: `${가글.스탯.닉네임}(이)가 [${등급[몬스터.스탯.번호].이름}]유물 ${유물모음[몬스터.스탯.번호].이름} 드랍!`
        });

    if (error) {
        console.log("로그기록 INSERT 에러:", error);
    }
}








//정렬 최상위
.order("스탯->>마신", { ascending: false })
    .limit(1)
    .maybeSingle();

    // 제외
    .neq("스탯->>닉네임", "나주인장아니다")


//순위
결과.가글전당.sort((a, b) => b.스탯.전투력 - a.스탯.전투력);
//순위에 필터적용
data
    .filter(v => v.스탯?.마신?.방어 > 0)
    .sort((a, b) => b.스탯.마신.방어 - a.스탯.마신.방어);

결과.가글전당 = 결과.가글전당
    .filter(v => v.스탯.전투력)
    .sort((a, b) => b.스탯.전투력 - a.스탯.전투력);




//전체유저 병렬처리
const { data, error } = await supabase
    .from("가글서브")
    .select("*")
    .neq("스탯->>닉네임", "나주인장아니다");

if (error) {
    return res.json({ 성공: false, 오류: "실패" });
}

await Promise.all(
    data.map(u => {

        u.스탯.우편함 = {

        }
        return supabase
            .from("가글서브")
            .update({
                스탯: data.스탯
            })
            .eq("id", u.id);
    })
);







// 전체조회
const { data, error } = await supabase
    .from("가글")
    .select("*")
    .eq("스탯->>최고층", 가글.스탯.최고층)

if (!data || error) {
    return res.json({ 성공: false, 오류: "실패" });
}
