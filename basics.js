const a = [1, 2, 3, 4, 5, 6, 7, 8];
let b = [];
const muiltple = (i) => {
  if (i % 2) {
    return i * 2;
  } else return null;
};

const filterlogic = (n) => {
  if (n % 2 == 0) {
    if (n == null) {
      return false;
    } else {
      return true;
    }
  } else return false;
};

const answer = a.map(muiltple).filter(filterlogic);

console.log(answer);
