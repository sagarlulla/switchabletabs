function setupTabs() {
        document.querySelectorAll(".tabs__button").forEach(function (button) {
                button.addEventListener("click", function () {
                        const sideBar = button.parentElement;
                        const tabsContainer = sideBar.parentElement;
                        const tabNumber = button.dataset.forTab;
                        const tabToActivate = tabsContainer.querySelector(`.tabs__content[data-tab="${tabNumber}"]`);

                        sideBar.querySelectorAll(".tabs__button").forEach(function (button) {
                                button.classList.remove("tabs__button--active");
                        });
                        tabsContainer.querySelectorAll(".tabs__content").forEach(function (tab) {
                                tab.classList.remove("tabs__content--active");
                        });
                        button.classList.add("tabs__button--active");
                        tabToActivate.classList.add("tabs__content--active");
                });
        });
}

document.addEventListener("DOMContentLoaded", function () {
        setupTabs();
        document.querySelectorAll(".tabs").forEach(function (tabsContainer) {
                tabsContainer.querySelector(".tabs__sidebar .tabs__button").click();
        })
})