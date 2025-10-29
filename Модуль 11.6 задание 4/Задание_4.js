function userNumberGet(numberStart, numberEnd) {
    let nowNumber = numberStart;
    
    const intervalId = setInterval(() => {
      console.log(nowNumber);
      nowNumber++;
      
      if (nowNumber > numberEnd) {
        clearInterval(intervalId)
      }
    }, 1000);
  }
  userNumberGet(5, 15);