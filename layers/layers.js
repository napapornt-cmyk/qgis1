var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_12_1 = new ol.format.GeoJSON();
var features_12_1 = format_12_1.readFeatures(json_12_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_12_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_12_1.addFeatures(features_12_1);
var lyr_12_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_12_1, 
                style: style_12_1,
                popuplayertitle: 'พิกัด12',
                interactive: true,
                title: '<img src="styles/legend/12_1.png" /> พิกัด12'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_12_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_12_1];
lyr_12_1.set('fieldAliases', {'fid': 'fid', 'Pro': 'Pro', 'Pro1': 'Pro1', 'Amp': 'Amp', 'Amp1': 'Amp1', 'Location': 'Location', 'Lat': 'Lat', 'Long': 'Long', });
lyr_12_1.set('fieldImages', {'fid': '', 'Pro': '', 'Pro1': '', 'Amp': '', 'Amp1': '', 'Location': '', 'Lat': '', 'Long': '', });
lyr_12_1.set('fieldLabels', {'fid': 'no label', 'Pro': 'no label', 'Pro1': 'no label', 'Amp': 'no label', 'Amp1': 'no label', 'Location': 'no label', 'Lat': 'no label', 'Long': 'no label', });
lyr_12_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});