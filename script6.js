/* script.js 
   Author:
   Date:
*/


$(document).ready(function(){ // begin document.ready block

  $('.frosting').click(function () {
    $(this).animate({
      left: '-30px',
      top: '-200px'
    }, 900, function() {
      $(this).hide();
        $('.frosted img').fadeIn(150);



    });
  });
});

  $('.cherries').click(function () {
    $(this).animate({
      left: '-250px',
      top: '-1540px'
    }, 900, function() {

    });
  });
//end document.ready block