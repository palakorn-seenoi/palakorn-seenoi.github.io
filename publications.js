{
const ME='P. Seenoi';
const journal=[
 {y:2026,t:'Stable and efficient covariance estimation for sample L-moments using H\u00e1jek projections',a:'J. Park, P. Seenoi, J.-S. Park',s:'arXiv preprint arXiv:2610.41640',d:'10.48550/arXiv.2610.41640'},
 {y:2026,t:'Exact covariance structure and efficient computation for L-comoments',a:'P. Seenoi, J.-S. Park',s:'arXiv preprint arXiv:2610.28387',d:'10.48550/arXiv.2610.28387'},
 {y:2026,t:'LHmom: An R package for higher order L-moment estimation',a:'P. Seenoi, Y. Shin, P. Busababodhin, J.-S. Park',s:'<i>SoftwareX</i> 35, 102962',d:'10.1016/j.softx.2026.102962'},
 {y:2026,t:'XGBoost-Deep Residual (FedXGB-ResNet) collaborative porosity prediction in a federated learning framework',a:'T. Zhao, G. Chen, J. Li, C. Pang, P. Seenoi, N. Papukdee, P. Busababodhin',s:'<i>Journal of Seismic Exploration</i> 35(2), 025440094',d:'10.36922/jse025440094'},
 {y:2025,t:'Hybrid convolutional neural network–graph attention network–gradient boosting decision tree model for seismic impedance inversion prediction',a:'T. Zhao, G. Chen, C. Pang, P. Seenoi, N. Papukdee, P. Busababodhin, Y. Du',s:'<i>Journal of Seismic Exploration</i> 34(5), 81',d:'10.36922/jse025310051'},
 {y:2025,t:'An attention-guided graph neural network and U-Net++-based reservoir porosity prediction system',a:'G. Chen, T. Zhao, C. Pang, P. Seenoi, N. Papukdee, P. Busababodhin',s:'<i>Journal of Seismic Exploration</i> 34(4), 70',d:'10.36922/jse025300044'},
 {y:2025,t:'Time-lapse earthquake difference prediction based on physics-informed long short-term memory coupled with interpretability boosting',a:'T. Zhao, G. Chen, C. Pang, P. Seenoi, N. Papukdee, P. Busababodhin',s:'<i>Journal of Seismic Exploration</i> 34(3), 25',d:'10.36922/jse025310049'},
 {y:2023,t:'Probability models and some mathematical techniques on parameter estimation for daily rainfall extremes: Application to daily rainfall in southern Thailand',a:'S. Suraphee, T. Phoophiwfa, W. Rattanametawee, P. Seenoi, A. Volodin, P. Busababodhin',s:'<i>Lobachevskii Journal of Mathematics</i> 44(11), 4881–4892',d:'10.1134/S1995080223110355'},
 {y:2023,t:'Spatial dependence analysis of weekly moving cumulative rainfall for flood risk assessment',a:'P. Chomphuwiset, T. Phoophiwfa, W. Kannika, P. Seenoi, S. Suraphee, J.-S. Park, P. Busababodhin',s:'<i>Atmosphere</i> 14(10), 1525',d:'10.3390/atmos14101525'},
 {y:2023,t:'Discrete odd inverse Pareto exponential distribution: Properties, estimation and applications',a:'P. Saengthong, P. Seenoi',s:'<i>Progress in Applied Science and Technology</i> 13(1)',d:'10.60101/past.2023.250004'},
 {y:2020,t:'Bayesian inference in extremes using the four-parameter kappa distribution',a:'P. Seenoi, P. Busababodhin, J.-S. Park',s:'<i>Mathematics</i> 8(12), 2180',d:'10.3390/math8122180'},
 {y:2020,t:'Extreme value modeling of maximum temperature in Upper Northeastern of Thailand',a:'P. Seenoi, R. Tangsuwan, S. Sukaram',s:'<i>Burapha Science Journal</i> 25(2), 804\u2013821',d:'',u:'https://scijournal.buu.ac.th/index.php/sci/article/view/3045'},
 {y:2019,t:'The log beta generalized Weibull regression model for lifetime data',a:'N. Chanasriphum, P. Seenoi, W. Srisodaphol',s:'<i>Journal of Physics: Conference Series</i> 1366, 012121',d:'10.1088/1742-6596/1366/1/012121'},
 {y:2014,t:'The length-biased exponentiated inverted Weibull distribution',a:'P. Seenoi, T. Supapakorn, W. Bodhisuwan',s:'<i>International Journal of Pure and Applied Mathematics</i> 92(2), 191–206',d:'10.12732/ijpam.v92i2.5'},
 {y:2012,t:'A rainfall distribution for the Lampao site in the Chi River Basin, Thailand',a:'B. Kumphon, A. Kaew-Man, P. Seenoi',s:'<i>Journal of Water Resource and Protection</i> 4(10), 866\u2013869',d:'10.4236/jwarp.2012.410101'},
 {y:2010,t:'Test statistics for selecting multiple linear regression models (in Thai)',a:'P. Seenoi, J. Jitthavech',s:'<i>Burapha Science Journal</i> 15(2), 47\u201356',u:'https://scijournal.buu.ac.th/index.php/sci/article/view/827'}
];
const row=p=>{
 const link=p.d?` &middot; <a href="https://doi.org/${p.d}">doi:${p.d}</a>`:(p.u?` &middot; <a href="${p.u}">article page</a>`:'');
 return `<li><span class="y">${p.y}</span><div><div class="t">${p.t}</div><div class="au">${p.a.replace(ME,'<b>'+ME+'</b>')}</div><div class="src">${p.s}${link}</div></div></li>`;
};
document.getElementById('journal').innerHTML=journal.map(row).join('');
}
