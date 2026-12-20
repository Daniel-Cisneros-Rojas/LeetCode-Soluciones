/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function(nums, target) {
    //verificar extremos izquierdo
    if(target<nums[0]){return 0};
    //verificar extremo derecho
    if(target>nums[nums.length-1]){return nums.length};

    //avanzar en arreglo
    for(let i=0;i<nums.length;i++)
    {
        if(nums[i]==target)
        {
            //si se encuentra se retorna posicion
            return i;
        }else if(nums[i]>target){
            //el primer numero mayor indica la posicion que deberi tener
            return i;
        }
    }

    
};