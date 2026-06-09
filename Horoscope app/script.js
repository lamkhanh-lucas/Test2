 const waterSigns = {
    cancer: {
        name: "Cự Giải",
        openings: [
            "Cảm xúc của bạn hôm nay sâu lắng như đại dương",
            "Trực giác của bạn đang rất mạnh mẽ",
            "Một ngày để chăm sóc cho tổ ấm của mình"
        ],
        advice: [
            "hãy lắng nghe con tim mình",
            "đừng ngại thể hiện sự quan tâm với người thân",
            "dành thời gian nghỉ ngơi để nạp lại năng lượng"
        ],
        luckyNumbers: [2,7,11]
    },
    scorpio: {
        name: "Bọ Cạp",
        openings: [
            "Sức mạnh nội tâm của bạn đang tỏa sáng",
            "Hôm nay là ngày của những khám phá bất ngờ",
            "Đam mê trong bạn đang bùng cháy"
        ],
        advice: [
            "hãy tin vào bản năng của mình",
            "buông bỏ những gì không còn phục vụ bạn",
            "đối mặt với thử thách bằng sự quyết đoán"
        ],
        luckyNumbers: [29,10,2000]
    },
    pisces: {
        name: "Song Ngư",
        openings: [
            "Trí tưởng tượng của bạn đang bay bổng",
            "Một ngày tràn đầy cảm hứng nghệ thuật",
            "Tâm hồn nhạy cảm của bạn nhìn thấu mọi điều"
        ],
        advice: [
            "hãy theo đuổi giấc mơ của mình",
            "tin vào dòng chảy của vũ trụ",
            "dành chút thời gian cho sự tĩnh lặng"
        ],
        luckyNumbers: [23,3,1973]
    }
}

const pickRandom = (arr) => arr[Math.floor(Math.random()*arr.length)]

const generateMessage = (sign) => {
    const data = waterSigns[sign];
    if (!data) return "Cung này không phải Cung nước" 
    const opening = pickRandom(data.openings);
    const advice = pickRandom(data.advice);
    const lucky = pickRandom(data.luckyNumbers);
    return `${data.name}: ${opening}, ${advice}. Con số may mắn: ${lucky}`;
}

console.log(generateMessage("scorpio"));

console.log(generateMessage('pisces'))