// const para = document.querySelector('.para');
// const userPara = document.querySelector('.userPara');
// const compPara = document.querySelector('.compPara');
// const reset = document.querySelector('.reset');


// const stofunc = () => {
//     console.log('stone was clicked');
// }
// const papfunc = () => {
//     console.log('paper was clicked');
// }
// const scifunc = () => {
//     console.log('scissor was clicked');
// }

//     let userScore = 0;
//     let compScore = 0;
// const compPlay = (choice) => {
//     let ans = ['stone','paper','scissor'];
//     let solution = ans[Math.floor(Math.random()*ans.length)];

//     if(choice === 'stone' && solution === 'stone') {
//         para.innerHTML = `It is a draw user-choice:${choice} computer-choice:${solution}`;
//         userScore += 1;
//         compScore +=1;
//     } else if(choice === 'stone' && solution === 'paper') {
//         para.innerHTML = `you lose user-choice: ${choice} computer-choice : ${solution}`;
//         compScore += 1;
//     } else if(choice === 'stone' && solution === 'scissor') {
//         para.innerHTML = `you win user-choice: ${choice} computer-choice : ${solution}`;
//         userScore +=1;
//     }else if(choice === 'paper' && solution === 'stone') {
//         para.innerHTML = `you win user-choice: ${choice} computer-choice${solution}`
//         userScore += 1;
//     } else if(choice === 'paper' && solution === 'paper') {
//         para.innerHTML = `It is a draw user-choice: ${choice} computer-choice: ${solution}`;
//         userScore += 1;
//         compScore += 1;
//     } else if(choice === 'paper' && solution === 'scissor') {
//         para.innerHTML = `you lose user-choice: ${choice} computer-choice: ${solution}`;
//         compScore += 1;
//     } else if(choice === 'scissor' && solution === 'stone') {
//         para.innerHTML = `you lose user-choice: ${choice} computer-choice: ${solution}`;
//         compScore += 1;
//     } else if(choice === 'scissor' && solution === 'paper') {
//         para.innerHTML = `you win user-choice: ${choice} computer-choice: ${solution}`;
//         userScore += 1;
//     } else if(choice === 'scissor' && solution === 'scissor') {
//         para.innerHTML = `It is a draw user-choice: ${choice} computer-choice: ${solution}`;
//         userScore += 1;
//         compScore += 1;
//     }
//     userPara.innerHTML = `user-score : ${userScore}     computer-score : ${compScore}`;
//     // if(stofunc()) {
//     //     if(solution === 'stone') {
//     //         console.log('it is a draw');
//     //     }
//     //     if(solution === 'paper') {
//     //         console.log('you lose');
//     //     }
//     //     if(solution === 'scissor') {
//     //         console.log('you win');
//     //     }
//     // } else if(papfunc()) {
//     //    if(solution === 'stone') {
//     //     console.log('you win');
//     //    }
//     //    if(solution === 'paper') {
//     //     console.log('it is a draw');
//     //    }
//     //    if(solution === 'scissor') {
//     //     console.log('you lose');
//     //    }
//     // } else if(scifunc()) {
//     //     if(solution === 'stone') {
//     //         console.log('you lose');
//     //     }
//     //     if(solution === 'paper') {
//     //         console.log('you win');
//     //     }
//     //     if(solution === 'scissor') {
//     //         console.log('it is a draw');
//     //     }
//     // }
//     reset.addEventListener('click', () => {
//     userScore = 0;
//     compScore = 0;
//     userPara.innerHTML = `user-score : ${userScore} computer-score : ${compScore}`;
//     para.innerHTML = '';
// });
// }

const para = document.querySelector('.para');
const resetBtn = document.querySelector('.reset');
const userPara = document.querySelector('.userPara');
const compPara = document.querySelector('.compPara');

let userScore = 0;
let compScore = 0;

function clearData() {
    userScore = 0;
    compScore = 0;
   userPara.innerHTML = '';
   para.innerHTML = '';
}

function compPlay(choice) {
let ans = ['stone','paper','scissor'];
let rand = ans[Math.floor(Math.random() * ans.length)];

if(choice === 'stone' && rand === 'stone') {
    para.innerHTML = `  You tie. You : ${choice} Computer : ${rand}`;
    userScore++;
    compScore++;
  } else if (choice === 'stone' && rand === 'paper') {
    para.innerHTML = `You lose. You : ${choice} Computer : ${rand}`;
    compScore++;
  } else if(choice === 'stone' && rand === 'scissor') {
    para.innerHTML = `You win. You : ${choice} Computer : ${rand}`;
    userScore++;
  } else if(choice === 'paper' && rand === 'stone') {
    para.innerHTML = `  You win. You : ${choice} Computer : ${rand}`;
    userScore++;
  } else if (choice === 'paper' && rand === 'paper') {
    para.innerHTML = `You tie. You : ${choice} Computer : ${rand}`;
    userScore++;
    compScore++;
  } else if(choice === 'paper' && rand === 'scissor') {
    para.innerHTML = `You lose. You : ${choice} Computer : ${rand}`;
    compScore++;
  } else if(choice === 'scissor' && rand === 'stone') {
    para.innerHTML = `  You lose. You : ${choice} Computer : ${rand}`;
    compScore++;
  } else if (choice === 'scissor' && rand === 'paper') {
    para.innerHTML = `You win. You : ${choice} Computer : ${rand}`;
    userScore++;
  } else if(choice === 'scissor' && rand === 'scissor') {
    para.innerHTML = `You tie. You : ${choice} Computer : ${rand}`;
    userScore++;
    compScore++;
  }
  display();
}

function display() {
userPara.innerHTML = ` User : ${userScore} Computer : ${compScore}`;
}

resetBtn.addEventListener('click', () => {
   clearData();
});