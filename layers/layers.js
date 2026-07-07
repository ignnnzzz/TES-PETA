var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_SHP_TULANG_BAWANG_1_1 = new ol.format.GeoJSON();
var features_SHP_TULANG_BAWANG_1_1 = format_SHP_TULANG_BAWANG_1_1.readFeatures(json_SHP_TULANG_BAWANG_1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP_TULANG_BAWANG_1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP_TULANG_BAWANG_1_1.addFeatures(features_SHP_TULANG_BAWANG_1_1);
var lyr_SHP_TULANG_BAWANG_1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP_TULANG_BAWANG_1_1, 
                style: style_SHP_TULANG_BAWANG_1_1,
                popuplayertitle: 'SHP_TULANG_BAWANG_1',
                interactive: true,
    title: 'SHP_TULANG_BAWANG_1<br />\
    <img src="styles/legend/SHP_TULANG_BAWANG_1_1_0.png" /> 19600 - 30800<br />\
    <img src="styles/legend/SHP_TULANG_BAWANG_1_1_1.png" /> 30800 - 57800<br />\
    <img src="styles/legend/SHP_TULANG_BAWANG_1_1_2.png" /> 57800 - 66600<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_SHP_TULANG_BAWANG_1_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_SHP_TULANG_BAWANG_1_1];
lyr_SHP_TULANG_BAWANG_1_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Laki_Laki': 'Laki_Laki', 'Perempuan': 'Perempuan', 'Jumlah_Pen': 'Jumlah_Pen', 'Penggunaan': 'Penggunaan', });
lyr_SHP_TULANG_BAWANG_1_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'TextEdit', 'TIPADM': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', 'Laki_Laki': 'TextEdit', 'Perempuan': 'TextEdit', 'Jumlah_Pen': 'TextEdit', 'Penggunaan': 'TextEdit', });
lyr_SHP_TULANG_BAWANG_1_1.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'Laki_Laki': 'inline label - always visible', 'Perempuan': 'inline label - always visible', 'Jumlah_Pen': 'inline label - always visible', 'Penggunaan': 'inline label - always visible', });
lyr_SHP_TULANG_BAWANG_1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});