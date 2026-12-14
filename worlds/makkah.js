// Reuse a lightweight landmark from each stage for the five-question finale.
storyScenes.makkah=T=>makeStoryScene(T,(page,helpers)=>{
 const [name,n]=[['foundations',2],['elephant',0],['truth',2],['hira',2],['patience',2]][page]
 makkahViews[name](n,helpers)
})
