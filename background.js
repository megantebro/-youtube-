chrome.runtime.onMessage.addListener((msg, sender) => {
    if (msg.type === "YOUTUBE_OPENED") {
  
      // 今のウィンドウのアクティブなタブを検索
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const currentTab = tabs[0];
  
        // URL が YouTube なら閉じる
        if (currentTab && currentTab.url.includes("youtube.com")) {
            
          // 他のタブに ZenStudy があるか確認
          chrome.tabs.query({}, (allTabs) => {
            const hasZenStudy = allTabs.some(tab =>
              tab.url && tab.url.startsWith("https://www.nnn.ed.nico")
            );
            console.log(allTabs)
            if (hasZenStudy) {

              chrome.tabs.remove(currentTab.id);
            }
          });
  
        }
      });
  
    }
  });
  