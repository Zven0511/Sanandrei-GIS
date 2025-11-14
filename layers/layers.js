ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([201777.174511, 490678.196144, 203340.688682, 491588.897290]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Intravilan_1 = new ol.format.GeoJSON();
var features_Intravilan_1 = format_Intravilan_1.readFeatures(json_Intravilan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_Intravilan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Intravilan_1.addFeatures(features_Intravilan_1);
var lyr_Intravilan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Intravilan_1, 
                style: style_Intravilan_1,
                popuplayertitle: 'Intravilan',
                interactive: true,
                title: '<img src="styles/legend/Intravilan_1.png" /> Intravilan'
            });
var format_TerenuriActiveETERRA_2 = new ol.format.GeoJSON();
var features_TerenuriActiveETERRA_2 = format_TerenuriActiveETERRA_2.readFeatures(json_TerenuriActiveETERRA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_TerenuriActiveETERRA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerenuriActiveETERRA_2.addFeatures(features_TerenuriActiveETERRA_2);
var lyr_TerenuriActiveETERRA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerenuriActiveETERRA_2, 
                style: style_TerenuriActiveETERRA_2,
                popuplayertitle: 'Terenuri Active ETERRA',
                interactive: true,
                title: '<img src="styles/legend/TerenuriActiveETERRA_2.png" /> Terenuri Active ETERRA'
            });
var format_ConstructiiActiveETERRA_3 = new ol.format.GeoJSON();
var features_ConstructiiActiveETERRA_3 = format_ConstructiiActiveETERRA_3.readFeatures(json_ConstructiiActiveETERRA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_ConstructiiActiveETERRA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConstructiiActiveETERRA_3.addFeatures(features_ConstructiiActiveETERRA_3);
var lyr_ConstructiiActiveETERRA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConstructiiActiveETERRA_3, 
                style: style_ConstructiiActiveETERRA_3,
                popuplayertitle: 'Constructii Active ETERRA',
                interactive: true,
                title: '<img src="styles/legend/ConstructiiActiveETERRA_3.png" /> Constructii Active ETERRA'
            });
var format_SVCimitir_4 = new ol.format.GeoJSON();
var features_SVCimitir_4 = format_SVCimitir_4.readFeatures(json_SVCimitir_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVCimitir_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVCimitir_4.addFeatures(features_SVCimitir_4);
var lyr_SVCimitir_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVCimitir_4, 
                style: style_SVCimitir_4,
                popuplayertitle: 'SV-Cimitir',
                interactive: true,
                title: '<img src="styles/legend/SVCimitir_4.png" /> SV-Cimitir'
            });
var format_SVLocuinteCondominiu_5 = new ol.format.GeoJSON();
var features_SVLocuinteCondominiu_5 = format_SVLocuinteCondominiu_5.readFeatures(json_SVLocuinteCondominiu_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVLocuinteCondominiu_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVLocuinteCondominiu_5.addFeatures(features_SVLocuinteCondominiu_5);
var lyr_SVLocuinteCondominiu_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVLocuinteCondominiu_5, 
                style: style_SVLocuinteCondominiu_5,
                popuplayertitle: 'SV-Locuinte Condominiu',
                interactive: true,
                title: '<img src="styles/legend/SVLocuinteCondominiu_5.png" /> SV-Locuinte Condominiu'
            });
var format_SVParcurisiGradini_6 = new ol.format.GeoJSON();
var features_SVParcurisiGradini_6 = format_SVParcurisiGradini_6.readFeatures(json_SVParcurisiGradini_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVParcurisiGradini_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVParcurisiGradini_6.addFeatures(features_SVParcurisiGradini_6);
var lyr_SVParcurisiGradini_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVParcurisiGradini_6, 
                style: style_SVParcurisiGradini_6,
                popuplayertitle: 'SV-Parcuri si Gradini',
                interactive: true,
                title: '<img src="styles/legend/SVParcurisiGradini_6.png" /> SV-Parcuri si Gradini'
            });
var format_SVZoneVerziSpecializate_7 = new ol.format.GeoJSON();
var features_SVZoneVerziSpecializate_7 = format_SVZoneVerziSpecializate_7.readFeatures(json_SVZoneVerziSpecializate_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVZoneVerziSpecializate_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVZoneVerziSpecializate_7.addFeatures(features_SVZoneVerziSpecializate_7);
var lyr_SVZoneVerziSpecializate_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVZoneVerziSpecializate_7, 
                style: style_SVZoneVerziSpecializate_7,
                popuplayertitle: 'SV-Zone Verzi Specializate',
                interactive: true,
                title: '<img src="styles/legend/SVZoneVerziSpecializate_7.png" /> SV-Zone Verzi Specializate'
            });
var format_SVDAliniamentInfrastructura_8 = new ol.format.GeoJSON();
var features_SVDAliniamentInfrastructura_8 = format_SVDAliniamentInfrastructura_8.readFeatures(json_SVDAliniamentInfrastructura_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVDAliniamentInfrastructura_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVDAliniamentInfrastructura_8.addFeatures(features_SVDAliniamentInfrastructura_8);
var lyr_SVDAliniamentInfrastructura_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVDAliniamentInfrastructura_8, 
                style: style_SVDAliniamentInfrastructura_8,
                popuplayertitle: 'SVD-Aliniament Infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVDAliniamentInfrastructura_8.png" /> SVD-Aliniament Infrastructura'
            });
var format_SVAliniamentInfrastructura_9 = new ol.format.GeoJSON();
var features_SVAliniamentInfrastructura_9 = format_SVAliniamentInfrastructura_9.readFeatures(json_SVAliniamentInfrastructura_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVAliniamentInfrastructura_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVAliniamentInfrastructura_9.addFeatures(features_SVAliniamentInfrastructura_9);
var lyr_SVAliniamentInfrastructura_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVAliniamentInfrastructura_9, 
                style: style_SVAliniamentInfrastructura_9,
                popuplayertitle: 'SV-Aliniament Infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVAliniamentInfrastructura_9.png" /> SV-Aliniament Infrastructura'
            });
var format_CopaciSanandrei_10 = new ol.format.GeoJSON();
var features_CopaciSanandrei_10 = format_CopaciSanandrei_10.readFeatures(json_CopaciSanandrei_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciSanandrei_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciSanandrei_10.addFeatures(features_CopaciSanandrei_10);
var lyr_CopaciSanandrei_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciSanandrei_10, 
                style: style_CopaciSanandrei_10,
                popuplayertitle: 'Copaci Sanandrei',
                interactive: true,
                title: '<img src="styles/legend/CopaciSanandrei_10.png" /> Copaci Sanandrei'
            });
var format_CopaciCovaci_11 = new ol.format.GeoJSON();
var features_CopaciCovaci_11 = format_CopaciCovaci_11.readFeatures(json_CopaciCovaci_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciCovaci_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciCovaci_11.addFeatures(features_CopaciCovaci_11);
var lyr_CopaciCovaci_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciCovaci_11, 
                style: style_CopaciCovaci_11,
                popuplayertitle: 'Copaci Covaci',
                interactive: true,
                title: '<img src="styles/legend/CopaciCovaci_11.png" /> Copaci Covaci'
            });
var format_CopaciCarani_12 = new ol.format.GeoJSON();
var features_CopaciCarani_12 = format_CopaciCarani_12.readFeatures(json_CopaciCarani_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciCarani_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciCarani_12.addFeatures(features_CopaciCarani_12);
var lyr_CopaciCarani_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciCarani_12, 
                style: style_CopaciCarani_12,
                popuplayertitle: 'Copaci Carani',
                interactive: true,
                title: '<img src="styles/legend/CopaciCarani_12.png" /> Copaci Carani'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Intravilan_1.setVisible(true);lyr_TerenuriActiveETERRA_2.setVisible(true);lyr_ConstructiiActiveETERRA_3.setVisible(true);lyr_SVCimitir_4.setVisible(true);lyr_SVLocuinteCondominiu_5.setVisible(true);lyr_SVParcurisiGradini_6.setVisible(true);lyr_SVZoneVerziSpecializate_7.setVisible(true);lyr_SVDAliniamentInfrastructura_8.setVisible(true);lyr_SVAliniamentInfrastructura_9.setVisible(true);lyr_CopaciSanandrei_10.setVisible(true);lyr_CopaciCovaci_11.setVisible(true);lyr_CopaciCarani_12.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Intravilan_1,lyr_TerenuriActiveETERRA_2,lyr_ConstructiiActiveETERRA_3,lyr_SVCimitir_4,lyr_SVLocuinteCondominiu_5,lyr_SVParcurisiGradini_6,lyr_SVZoneVerziSpecializate_7,lyr_SVDAliniamentInfrastructura_8,lyr_SVAliniamentInfrastructura_9,lyr_CopaciSanandrei_10,lyr_CopaciCovaci_11,lyr_CopaciCarani_12];
lyr_Intravilan_1.set('fieldAliases', {'fid': 'fid', });
lyr_TerenuriActiveETERRA_2.set('fieldAliases', {'fid': 'fid', 'Nr. CF': 'Nr. CF', });
lyr_ConstructiiActiveETERRA_3.set('fieldAliases', {'FID': 'FID', 'ID Constr': 'ID Constr', });
lyr_SVCimitir_4.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVLocuinteCondominiu_5.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVParcurisiGradini_6.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVZoneVerziSpecializate_7.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVDAliniamentInfrastructura_8.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVAliniamentInfrastructura_9.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_CopaciSanandrei_10.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_CopaciCovaci_11.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_CopaciCarani_12.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_Intravilan_1.set('fieldImages', {'fid': 'TextEdit', });
lyr_TerenuriActiveETERRA_2.set('fieldImages', {'fid': 'TextEdit', 'Nr. CF': 'TextEdit', });
lyr_ConstructiiActiveETERRA_3.set('fieldImages', {'FID': 'TextEdit', 'ID Constr': 'TextEdit', });
lyr_SVCimitir_4.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVLocuinteCondominiu_5.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVParcurisiGradini_6.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVZoneVerziSpecializate_7.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVDAliniamentInfrastructura_8.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVAliniamentInfrastructura_9.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_CopaciSanandrei_10.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_CopaciCovaci_11.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_CopaciCarani_12.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_Intravilan_1.set('fieldLabels', {'fid': 'inline label - visible with data', });
lyr_TerenuriActiveETERRA_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'Nr. CF': 'inline label - visible with data', });
lyr_ConstructiiActiveETERRA_3.set('fieldLabels', {'FID': 'inline label - visible with data', 'ID Constr': 'inline label - visible with data', });
lyr_SVCimitir_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVLocuinteCondominiu_5.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVParcurisiGradini_6.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVZoneVerziSpecializate_7.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVDAliniamentInfrastructura_8.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVAliniamentInfrastructura_9.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_CopaciSanandrei_10.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciCovaci_11.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciCarani_12.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciCarani_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});