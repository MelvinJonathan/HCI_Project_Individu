document.addEventListener("DOMContentLoaded", () => {
    const bannerWrapper = document.querySelector(".banner-img-wrapper");
    const banners = document.querySelectorAll(".banner-img");
    let currentIndex = 0;
    const totalBanners = banners.length;
    const firstBannerClone = banners[0].cloneNode(true);
    bannerWrapper.appendChild(firstBannerClone);

    function showNextBanner() {
        currentIndex++;
        if (currentIndex > totalBanners) {
            bannerWrapper.style.transition = 'none';
            bannerWrapper.style.transform = 'translateX(0)';
            currentIndex = 1;
            setTimeout(() => {
                bannerWrapper.style.transition = 'transform 1s ease-in-out';
                bannerWrapper.style.transform = `translateX(${-currentIndex * 100}%)`;
            }, 20); 
        } else {
            bannerWrapper.style.transform = `translateX(${-currentIndex * 100}%)`;
        }
    }

    setInterval(showNextBanner, 5000);
});
