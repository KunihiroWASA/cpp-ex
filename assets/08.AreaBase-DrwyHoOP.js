var e=`#include <iostream> 

class AreaBase {
  public:
    double height;
    double width;
};

// 長方形 Rectangle クラスと二等辺三角形 Isosceles クラスを AreaBase から継承して実装しなさい．

// これより下は編集しない．
int main() {
    Rectangle r(3, 4);
    Isosceles i(3, 4);

    std::cout << "高さ 3, 幅 4 の長方形の面積は"  << r.area() << std::endl;
    std::cout << "高さ 3, 幅 4 の二等辺三角形の面積は" << i.area() << std::endl;
}`;export{e as default};