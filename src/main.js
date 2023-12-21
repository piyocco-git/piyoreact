function main () {
    $('#item').change(
        function () {
            if (!this.files.length) {
                return;
            }
            var file = $(this).prop('files')[0];
            var fr = new FileReader();
            var styles = {
                // 画像選択前のstyle
                "background-image", "none",
                "background-repeat", "no-repeat",
                "background-size", "cover",
                "background-position", "center center",
            };
            $('.preview').css(styles);
            fr.onload = function() {
                var styles = {
                    // 画像選択後のstyle
                    "background-image", 'url(' + fr.result + ')',
                    "background-repeat", "no-repeat",
                    "background-size", "cover",
                    "background-position", "center center",
                };
                $('.preview').css(styles);
            }
            fr.readAsDataURL(file);
        }
    )
};
  
  export default main()