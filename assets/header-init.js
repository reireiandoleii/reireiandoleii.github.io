function initHeaderAnimation() {
    var compositionId = 'D69E902BA0670143A65E7645787E0F70';
    var composition = AdobeAn.getComposition(compositionId);
    var lib = composition.getLibrary();

    document.querySelectorAll('.banner-animation canvas').forEach(function (canvas) {
        var stage = new lib.Stage(canvas);
        var exportRoot = new lib.headerr();
        var container = canvas.parentElement;

        stage.addChild(exportRoot);
        createjs.Ticker.framerate = lib.properties.fps;
        createjs.Ticker.addEventListener('tick', stage);

        function resizeCanvas() {
            var scale = Math.max(
                container.clientWidth / lib.properties.width,
                container.clientHeight / lib.properties.height
            );
            var pixelRatio = window.devicePixelRatio || 1;
            var displayWidth = lib.properties.width * scale;
            var displayHeight = lib.properties.height * scale;
            var horizontalAlignment = window.matchMedia('(max-width: 600px)').matches ? 0.15 : 0.5;

            canvas.style.width = displayWidth + 'px';
            canvas.style.height = displayHeight + 'px';
            canvas.style.left = (container.clientWidth - displayWidth) * horizontalAlignment + 'px';
            canvas.style.top = (container.clientHeight - displayHeight) / 2 + 'px';
            canvas.width = Math.round(displayWidth * pixelRatio);
            canvas.height = Math.round(displayHeight * pixelRatio);
            stage.scaleX = scale * pixelRatio;
            stage.scaleY = scale * pixelRatio;
            stage.update();
        }

        resizeCanvas();
        new ResizeObserver(resizeCanvas).observe(container);
        window.addEventListener('resize', resizeCanvas);
    });

    AdobeAn.compositionLoaded(compositionId);
}
