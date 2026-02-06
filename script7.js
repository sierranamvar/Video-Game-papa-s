/* script.js 
   Author:
   Date:
*/


$(document).ready(function(){ // begin document.ready block


   $('.servebutton').click(function(){
      $(this).hide();
      $(".complete").show();
});
});
   $('.complete').hover(function(){
      $(".redo").show();

}); //end document.ready block