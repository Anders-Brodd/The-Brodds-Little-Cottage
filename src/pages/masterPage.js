// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(function () {
    $w('#closureBanner').text = 'The Little Cottage is closed for the 2027 season.';
    $w('#closureBanner').show();

    $w('#contactInfo').hide();
    $w('#contactDetails').hide();
    $w('#contactForm').hide();
    $w('#phoneNumber').hide();
    $w('#emailAddress').hide();
});
