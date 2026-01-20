const censorwords=["Sad","bad"];
var customcensor=[];
function censorify(str)
{
    for(i in censorwords)
        str.replace(censorwords[i],"***");
    for(i in customcensor)
        str.replace(customcensor[i],"***");
}
function addword(str)
{
    customcensor.push(str);
}
function getcensorwords()
{
    return censorwords.concat(customcensor);
}
module.exports={
    censorify,
    addword,
    getcensorwords
}