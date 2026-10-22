var e=`#include <iostream>
#include <tuple>
#include <vector>

// vec は空でないこと
std::tuple<int, int> minAndMax(const std::vector<int>& vec) {
    int minValue = vec.at(0), maxValue = vec.at(0);
    for (const auto& e : vec) {
        if (minValue > e) {
            minValue = e;
        }
        if (maxValue < e) {
            maxValue = e;
        }
    }
    return {minValue, maxValue}; 
}

int main() {
    std::vector<int> vec{3, 1, 4, 1, 10, 23, -3};
    auto [x, y] = minAndMax(vec); // 構造化束縛！
    std::cout << "Min: " << x << std::endl;
    std::cout << "Max: " << y << std::endl;
}
`;export{e as default};