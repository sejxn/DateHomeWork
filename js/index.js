function dateUpdate(){
    const time = document.querySelector("#timer");
    const currentDate = new Date();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const day = currentDate.getDate();
    const hour = currentDate.getHours();
    const minute = currentDate.getMinutes();
    const second = currentDate.getSeconds();

    time.innerHTML = `${year}년 ${month + 1}월 ${day}일 ${hour}시 ${minute}분 ${second}초`;

    console.log(year, month, day, hour, minute, second);
}

function appStart(){
    setInterval(dateUpdate, 1000);
}

appStart();