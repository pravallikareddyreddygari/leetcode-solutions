const cl=console.log
var targetIndices = function(nums, target) {
    let res=[]
    let p=[...nums].sort((a,b)=>a-b)
    for(let i=0;i<nums.length;i++){
        if(p[i]==target){
            res.push(i)
        }
    }
    return res
};