const [fName, ageText, course, day, isMember, hasCoupon] = [
  "이수영",
  "17",
  "수영기초",
  "토",
  true,
  true,
];
// 1 단계
console.log(
  `회원: ${fName} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);
// 2 단계

function setFee(ageText) {
  let ageGroup;
  let baseFee;
  age = Number(ageText);

  console.log(typeof ageText, typeof age);
  if (age < 20) {
    ageGroup = "청소년";
    baseFee = 40000;
  } else if (age >= 20 && age <= 64) {
    ageGroup = "성인";
    baseFee = 60000;
  } else {
    ageGroup = "경로";
    baseFee = 30000;
  }
  console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee.toLocaleString()}원`);
  return [ageGroup, baseFee];
}

const [groupText, baseFee] = setFee("17");

// 3 단계
function setWeekendFee(day, baseFee) {
  let fee;
  let w_str;
  switch (day) {
    case "토":
    case "일":
      w_str = "주말반";
      fee = baseFee + 5000;
      break;

    default:
      w_str = "평일반";
      fee = baseFee;
      break;
  }
  return [w_str, fee];
}
const [w_string, w_fee] = setWeekendFee(day, baseFee);

function discount(fee, isMember, hasCoupon) {
  let discounted_fee = isMember ? Math.round(fee - fee * 0.1) : fee;
  discounted_fee = hasCoupon ? discounted_fee - 5000 : discounted_fee;
  return discounted_fee;
}
const totalFee = discount(w_fee, isMember, hasCoupon);

console.log(
  `${course} ${w_string} . ${isMember ? "회원" : "비회원"} -> 월 수강료 ${totalFee.toLocaleString()}`,
);

function accFee(fee) {
  let total = 0;
  let months = 0;
  while (total < 300000) {
    total += fee;
    months++;
    if (months < 7) {
      console.log(`${months}개월: ${total.toLocaleString()}원`);
    }
  }
  console.log(
    `${months + 1}개월째에 누적 ${total.toLocaleString()}원으로 30만 원 이상이 됩니다.`,
  );
  return months + 1;
}

accFee(totalFee);
