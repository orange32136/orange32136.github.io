// 页面加载动画
$(window).on('load', function () {
    $("body").fadeIn(1000); // 页面淡入效果
});

// 图片懒加载（优化加载速度）
$(function () {
    $("img").each(function () {
        const imgSrc = $(this).attr("src");
        if (imgSrc) {
            $(this).attr("src", imgSrc).on("load", function () {
                $(this).fadeIn(500);
            });
        }
    });
});

// 收藏功能（本地存储，无需后端）
function collectCelebrity(name) {
    let collected = localStorage.getItem("collectedCelebrities") ? JSON.parse(localStorage.getItem("collectedCelebrities")) : [];
    if (!collected.includes(name)) {
        collected.push(name);
        localStorage.setItem("collectedCelebrities", JSON.stringify(collected));
        alert(`成功收藏 ${name} IP！可在本地查看收藏列表`);
    } else {
        alert(`${name} IP已在收藏中~`);
    }
}