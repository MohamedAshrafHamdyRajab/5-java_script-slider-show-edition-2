var array = ["file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/1-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/2-conan.jpg", 
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/3-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/4-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/5-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/6-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/7-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/8-conan.jpg",
             "file:///C:/Users/MOHAMED%20ASHRAF/Desktop/web_develop/web_develop%20projects/5-java_script%20%20slider%20show%20edition%202/images/9-conan.jpg"];
var img = document.getElementById('img');
var next = document.getElementById('next');
var number = document.getElementById('slideNumber');
next.onclick = function show()
{
	for(var i=0 ; i<9 ; i++)
	{	
		if(nowImage.src == array[8])
		{
			break;		
		}
		if(nowImage.src == array[7])
		{
			next.style.opacity = '0.5';
			nowImage.src = array[8];
			document.getElementById('8').classList.add('border');
			document.getElementById('7').classList.remove('border');
			break;
		}
		else if(nowImage.src == array[i])
		{	
			next.style.opacity = '1';
			prev.style.opacity = '1';
			nowImage.src = array[i+1];
			document.getElementById(i+1).classList.add('border');
			document.getElementById(i).classList.remove('border');
			break;
		}
	}
}
var prev = document.getElementById('prev');
prev.onclick = function show()
{
	for(var i=9 ; i>0 ; i--)
	{	
		if(nowImage.src == array[0])
		{
			prev.style.opacity = '0.5';
			break;		
		}
		else if(nowImage.src == array[1])
		{
			prev.style.opacity = '0.5';
			nowImage.src = array[0];
			document.getElementById('0').classList.add('border');
			document.getElementById('1').classList.remove('border');
			break;
		}
		else if(nowImage.src == array[i])
		{	
			prev.style.opacity = '1';
			next.style.opacity = '1';
			nowImage.src = array[i-1];
			document.getElementById(i-1).classList.add('border');
			document.getElementById(i).classList.remove('border');
			break;
		}
	}
}