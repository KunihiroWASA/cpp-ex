var e=`#include <iostream>
#include <utility>
#include <vector>

using vecInt = std::vector<int>;

int main() {
    vecInt vecX{1, 2, 3};
    std::cout << "ムーブ前の vecX のサイズ："
              << vecX.size() << std::endl;
    auto vecY = std::move(vecX); 
    std::cout << "ムーブ後の vecX のサイズ（値は未規定）："
              << vecX.size() << std::endl;
    for (const auto& e : vecY) {
        std::cout << e << " ";
    }
    std::cout << std::endl;
    return 0;
}
`;export{e as default};